import Background from "../Background.tsx";
import { checkUserStatus } from "../../utils/checkUserStatus.ts";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { supabase } from "../../lib/supabase";
import type { User } from "@supabase/supabase-js";
import type PostData from "../../types/PostData.ts";
import type UserData from "../../types/UserData.ts";
import Navbar from "../Navbar.tsx";
import Countdown from "../Countdown.tsx";
import Post from "../Post.tsx";
import { updatePostVotes } from "../../utils/updatePostVotes.ts";
import { getMostVotes } from "../../utils/getMostVotes.ts";
import type PromptData from "../../types/PromptData.ts";
import { getDataFromSupabase } from "../../utils/getDataFromSupabase.ts";

export default function Dashboard() {
    const [user, setUser] = useState<User | null>(null);
    const [userData, setUserData] = useState<UserData | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [prompt, setPrompt] = useState<PromptData | null>(null);
    const [posts, setPosts] = useState<PostData[] | null>(null);
    const [bestPosts, setBestPosts] = useState<PostData[] | null>(null);
    const navigate = useNavigate();

    // auth check
    useEffect(() => {
        const checkUser = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            setUser(user);
            setIsLoading(false);
        };

        checkUser();

        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setUser(prev => (prev?.id === session?.user?.id ? prev : session?.user ?? null));
            setIsLoading(false);
        });

        return () => subscription.unsubscribe();
    }, []);

    // checks if db for user exists
    useEffect(() => {
        if (!user) return;
        let isCancel = false;

        const checkStatus = async () => {
            const status = await checkUserStatus(user);
            if (isCancel) return;

            if (status === "missing") {
                navigate("/complete-profile");
            } else if (status === "error") {
                alert("An error occurred. Please try again later.");
            } else {
                setUserData(status);
            }
        };

        checkStatus();
        return () => { isCancel = true; };
    }, [user?.id]);

    // get posts and prompt for today
    useEffect(() => {
        const today = new Date().toISOString().slice(0, 10);
        let isCancel = false;

        const todaysData = async () => {
            const res = await getDataFromSupabase("posts", "day", today, false);
            if (isCancel) return;

            if (res === "error") {
                alert("An error occurred.");
                return;
            }
            setPosts(res);
            
            const best = await getMostVotes("posts", "votes");
            if (best == "error" || best == "topError") {
                alert("An error occurred.");
                return;
            }
            setBestPosts(best);
            
            // get todays prompts
            let prompt = await getDataFromSupabase("prompts", "day", today, true);
            if (prompt == "error") {
                alert("An error occurred.");
                return;
            }
            // adding a period to end of statements because i forgot to in the csv
            if (prompt.prompt.at(-1) != "!" && prompt.prompt.at(-1) != ".") {
                prompt.prompt += "."
            }
            setPrompt(prompt);
        };

        todaysData();
        return () => { isCancel = true; };
    }, []);

    if (isLoading || !userData || !bestPosts) return <p className="text-2xl text-center text-paprika">Loading...</p>;

    return (
        <Background>
            <>
                <Navbar img={userData.img} />
                <h1 className="text-paprika text-4xl text-center pt-24 lg:pt-36">Dashboard</h1>
                <div className="bg-charcoal max-w-full lg:max-w-1/2 mx-3 lg:mx-auto mt-12 rounded-lg p-6 flex flex-col justify-center gap-4">
                    <h1 className="text-paprika text-2xl text-center">Today's Prompt:</h1>
                    {prompt == null ? (
                        <p className="text-silver text-center text-xl">Loading...</p>
                    ) : (
                        <p className="text-center text-silver text-xl my-6">{prompt.prompt}</p>
                    )}
                    <Countdown />
                </div>

                <h1 className="text-paprika text-4xl text-center pt-24 mb-12">Today's Submissions</h1>
                {posts == null ? (
                    <p className="text-center text-floral text-xl mt-6">Loading...</p>
                ) : posts.length == 0 ? (
                    <p className="text-center text-floral text-xl mt-6">There are no posts for today. Why not add one?</p>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-12 mx-12">
                    {posts.map((post) => (
                        <Post 
                            key={post.id} 
                            post={post} 
                            onClick={ 
                                async (e) => {
                                    const res = await updatePostVotes(post, userData.user_id, e);
                                    if (res) {
                                        setPosts(posts => posts?.map(p => p.id === res.id ? res : p) ?? null)
                                    }
                                }}
                            best={bestPosts?.some(best => best.id == post.id)}
                        />
                    ))}
                    </div>
                )}

            </>
        </Background>
    );
}