import { useState } from "react";
import ChevronUpSVG from "../assets/ChevronUpSVG";
import ChevronDownSVG from "../assets/ChevronDownSVG";
import type PostData from "../types/PostData";
import { getMostVotes } from "../utils/getMostVotes";
import Post from "./Post";
import { getDataFromSupabase } from "../utils/getDataFromSupabase";

interface ArchiveBlockProps {
    date: string;
}

export default function ArchiveBlock({ date }: ArchiveBlockProps) {
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [posts, setPosts] = useState<PostData[] | null>(null);
    const [bestPosts, setBestPosts] = useState<PostData[] | null>(null);

    const handleBlockClick = async () => {
        setIsOpen(!isOpen);

        if (isOpen || posts) return; // dont call the db when not needed.

        const res = await getDataFromSupabase("posts", "day", date, false);
        if (res === "error") {
            setIsOpen(false);
            alert("An error occurred. Please try again later.");
            return;
        }

        const best = await getMostVotes("posts", "votes");
        if (best == "error" || best == "topError") {
            alert("An error occurred.");
            return;
        }
        setBestPosts(best);

        setPosts(res);
    };

    return (
        <div className="max-w-full lg:max-w-1/2 mx-3 lg:mx-auto mt-12 mb-12 bg-charcoal rounded-lg">
            <div
                className="bg-charcoal rounded-lg p-6 flex flex-row justify-between items-center cursor-pointer hover:scale-[1.05] transition-transform"
                onClick={handleBlockClick}
            >
                <h1 className="text-paprika text-xl ml-8">{date}</h1>
                {isOpen ? <ChevronUpSVG className="text-paprika w-12 h-8" /> : <ChevronDownSVG className="text-paprika w-12 h-8" />}
            </div>

            {isOpen && (
                posts === null || bestPosts == null ? (
                    <p className="text-center text-floral text-xl pb-6">Loading...</p>
                ) : posts.length === 0 ? (
                    <p className="text-center text-floral text-xl pb-6">There are no posts for this day.</p>
                ) : (
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 mx-8 pb-6">
                        {posts.map((post) => (
                            <Post key={post.id} post={post} voteable={false} best={bestPosts.some(best => best.id == post.id)}/>
                        ))}
                    </div>
                )
            )}
        </div>
    );
}