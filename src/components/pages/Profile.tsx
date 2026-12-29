import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { supabase } from "../../lib/supabase";
import type { User } from "@supabase/supabase-js";
import type UserData from "../../types/UserData";
import { checkUserStatus } from "../../utils/checkUserStatus";
import Background from "../Background";
import Navbar from "../Navbar";
import InputGroup from "../InputGroup";
import { updateDataOnSupabase } from "../../utils/updateDataOnSupabase";
import { logout } from "../../utils/logout";
import type PostData from "../../types/PostData";
import { getDataFromSupabase } from "../../utils/getDataFromSupabase";
import Post from "../Post";

export default function Profile() {
    const [user, setUser] = useState<User | null>(null);
    const [userData, setUserData] = useState<UserData | null>(null);
    const [usersPosts, setUsersPosts] = useState<PostData[] | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: "",
        displayName: "",
    });

    useEffect(() => {
        const checkUser = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            setUser(user);
            setIsLoading(false);
        };

        checkUser();

        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setUser(session?.user ?? null);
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

            if (status == "missing") {
                navigate("/complete-profile");
            } else if (status == "error") {
                alert("An error occurred. Please try again later.");
            } else {
                setUserData(status);
                setFormData((data) => ({
                    ...data,
                    email: status.email,
                    displayName: status.displayName,
                }));
            }
        }
        checkStatus();
        return () => { isCancel = true; };
    }, [user]);

    // get users posts
    useEffect(() => {
        if (!userData) return;
        let isCancel = false;

        const getPosts = async () => {
            const res = await getDataFromSupabase("posts", "user_id", userData.user_id, false);
            if (isCancel) return;

            if (res == "error") {
                alert("An error occurred.");
                return;
            }
            setUsersPosts(res);
        }

        getPosts();
        return () => { isCancel = true; };
    }, [userData?.user_id])

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (userData?.email == formData.email && userData.displayName == formData.displayName) return;
        if (userData?.email != formData.email) {
            const { data, error } = await supabase.auth.updateUser({
                email: formData.email
            });
            if (error) {
                alert(error.message);
                return;
            }
            console.log(data)
        }
        {/* jerry-rigged way of avoiding updating the same info */ }
        if (userData?.email != formData.email && userData?.displayName != formData.displayName) {
            updateDataOnSupabase("users", formData, userData?.id);
        } else if (userData.email == formData.displayName && userData.displayName != formData.displayName) {
            updateDataOnSupabase("users", { displayName: formData.displayName }, userData.id);
        } else if (userData.email != formData.email && userData.displayName == formData.displayName) {
            updateDataOnSupabase("users", { email: formData.email }, userData.id);
        }
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((data) => ({
            ...data,
            [name]: value,
        }));
    }

    const handleLogout = async () => {
        const res = await logout();
        if (res == "logout") {
            alert("Logged out!")
            navigate("/");
        } else {
            alert("An error occurred. Please try again.")
        }
    }

    const deleteAccount = async () => {
        const choice = prompt("Are you sure? This will delete all data relating to your account, and is irreversible. Enter 'YES' to continue.")
        if (choice !== "YES") {
            alert("Process Aborted");
            return;
        }

        const { data: { session } } = await supabase.auth.getSession();
        if (!session) {
            navigate("/");
            return;
        }

        const res = await fetch(`${import.meta.env.API_URL}/delete_account`, {
            method: "DELETE",
            headers: {
                Authorization: `Bearer ${session.access_token}`
            }
        });

        if (!res.ok) {
            return alert("An error occurred.");
        }

        await supabase.auth.signOut({ scope: "local" });
        navigate("/");
    }

    if (isLoading || !userData) return <p className="text-2xl text-center text-paprika">Loading...</p>;

    return (
        <Background>
            <>
                <Navbar img={userData.img} />
                <h1 className="text-paprika text-4xl text-center pt-24">Profile</h1>

                <h1 className="text-paprika text-2xl text-center pt-24 mb-12">Your Submissions</h1>
                {usersPosts == null ? (
                    <p className="text-silver text-center text-xl mt-12">Loading...</p>
                ) : usersPosts.length == 0 ? (
                    <p className="text-silver text-center text-xl mt-12">You have no posts. Why not make one?</p>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-12 mx-12">
                        {usersPosts.map((post: PostData) => (
                            <Post post={post} best={false}/>
                        ))}
                    </div>
                )}
                {/* Profile Info */}
                <h1 className="text-paprika text-2xl text-center pt-24">Profile Info</h1>
                <div className="flex flex-col lg:flex-row pt-12 justify-center gap-x-24 gap-y-12 mx-4 lg:mx-48">
                    <form className="bg-charcoal rounded-lg px-6 lg:px-18 py-6 flex flex-col gap-y-3 xl:flex-2 min-w-0 lg:min-w-1/2" onSubmit={(e) => handleSubmit(e)}>
                        <h1 className="text-paprika text-2xl text-center py-6">Change Information</h1>
                        <InputGroup
                            name="email"
                            type="email"
                            labelTitle="Email"
                            placeholder="email@email.com"
                            value={formData.email}
                            onUpdate={(e) => handleChange(e)}
                        />
                        <InputGroup
                            name="displayName"
                            type="text"
                            labelTitle="Display Name"
                            value={formData.displayName}
                            placeholder="John Doe"
                            onUpdate={(e) => handleChange(e)}
                        />
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="bg-paprika text-floral px-12 py-6 rounded-lg mt-3 mx-auto block text-2xl cursor-pointer hover:scale-[1.05] transition-transform"
                        >
                            {isLoading ? "Loading" : "Submit!"}
                        </button>
                    </form>
                </div>
                <div className="flex flex-col lg:flex-row mt-24 pb-8 justify-center gap-x-12">
                    <button
                        disabled={isLoading}
                        className="bg-paprika text-floral px-12 py-6 rounded-lg mt-3 block text-2xl cursor-pointer hover:scale-[1.05] transition-transform"
                        onClick={() => handleLogout()}
                    >
                        {isLoading ? "Loading" : "Log out"}
                    </button>
                    <button
                        disabled={isLoading}
                        className="bg-paprika text-floral px-12 py-6 rounded-lg mt-3 block text-2xl cursor-pointer hover:scale-[1.05] transition-transform"
                        onClick={() => deleteAccount()}
                    >
                        Delete Account
                    </button>
                </div>
            </>
        </Background>
    );
}