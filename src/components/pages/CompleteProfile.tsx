import { useState, useEffect } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "../../lib/supabase";
import Background from "../Background";
import InputGroup from "../InputGroup";
import { checkUserStatus } from "../../utils/checkUserStatus";
import { useNavigate } from "react-router";
import { uploadObjToSupabase } from "../../utils/uploadObjToSupabase";

export default function CompleteProfile() {
    const navigate = useNavigate();
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [needsProfile, setNeedsProfile] = useState(false);
    const [formData, setFormData] = useState({
        email: "",
        user_id: "",
        img: "",
        displayName: "",
    });

    // auth check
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

    useEffect(() => {
        if (isLoading) return;
        if (!user) {
            navigate("/login");
            return;
        };
        let isCancel = false;

        const checkStatus = async () => {
            const status = await checkUserStatus(user);
            if (isCancel) return;
            
            if (status === "missing") {
                setFormData((data) => ({
                    ...data,
                    email: user.email ?? "",
                    user_id: user.id,
                }));
                setNeedsProfile(true);
            } else if (status === "error") {
                alert("An error occurred. Please try again later.");
            } else {
                navigate("/dashboard");
            }
        };

        checkStatus();

        return () => { isCancel = true; };
    }, [user?.id, navigate, isLoading]);

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!user) return;
        const rand = Math.floor(Math.random() * (32)) + 1 //get random profile pic
        const payload = {
            ...formData,
            img: import.meta.env.VITE_STORAGE_URL + `profile_photos/${rand}.png`
        };

        const res = await uploadObjToSupabase("users", payload);
        if (res == "success") navigate("/dashboard");
        else {
            alert("An error occurred. Please try again later.");
            navigate(0);
        }
    }

    const handleFormUpdate = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((data) => ({
            ...data,
            [name]: value,
        }));
        console.log(formData)
    }

    if (isLoading || !needsProfile) return <p className="text-2xl text-center text-paprika">Loading...</p>;
    return (
        <Background>
            <>
                <h1 className="text-paprika text-4xl text-center pt-24">Complete Profile</h1>
                <p className="text-silver text-center text-xl mt-6 mb-8">Before you can start "sliceleing", we need some more info!</p>
                <form className="bg-charcoal max-w-full lg:max-w-1/2 mx-3 lg:mx-auto mt-12 rounded-lg p-6 flex flex-col gap-y-3" onSubmit={(e) => handleSubmit(e)}>
                    <InputGroup
                        name="email"
                        labelTitle="Email"
                        type="email"
                        disabled={true}
                        value={formData.email}
                        placeholder="email@email.com"
                        onUpdate={(e) => handleFormUpdate(e)}
                    />
                    <InputGroup 
                        type="text"
                        labelTitle="Display Name"
                        name="displayName"
                        value={formData.displayName}
                        placeholder="John Doe"
                        onUpdate={(e) => handleFormUpdate(e)}
                    />

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="bg-paprika text-floral px-12 py-6 rounded-lg mt-3 mx-auto block text-2xl cursor-pointer hover:scale-[1.05] transition-transform"
                    >
                        {isLoading ? "Loading" : "Submit!"}
                    </button>
                </form>
            </>
        </Background>
    );
}