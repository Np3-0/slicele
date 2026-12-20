import Background from "../Background.tsx";
import { getTimeUntilSwitch, formatTime } from "../../utils/getTimeUntilSwitch.ts";
import { checkUserStatus } from "../../utils/checkUserStatus.ts";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { supabase } from "../../lib/supabase";
import type { User } from "@supabase/supabase-js";
import type UserData from "../../types/UserData.ts";
import Navbar from "../Navbar.tsx";

export default function Dashboard() {
    const [user, setUser] = useState<User | null>(null);
    const [userData, setUserData] = useState<UserData | null>(null);
    const [isLoading, setIsLoading] = useState(true);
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
                console.log(userData);
            }
        }
        checkStatus();
        return () => { isCancel = true; };
    }, [user]);

    //updating time
    const [msLeft, setMsLeft] = useState(getTimeUntilSwitch);
    useEffect(() => {
        const interval = setInterval(() => {
            setMsLeft(getTimeUntilSwitch(),);
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    if (isLoading || !userData) return <p className="text-2xl text-center text-paprika">Loading...</p>;

    return (
        <Background>
            <>
                <Navbar img={userData.img} />
                <h1 className="text-paprika text-4xl text-center pt-24 lg:pt-36">Dashboard</h1>
                <div className="bg-charcoal max-w-full lg:max-w-1/2 mx-3 lg:mx-auto mt-12 rounded-lg p-6 flex flex-col justify-center gap-4">
                    <h1 className="text-paprika text-2xl text-center">Today's Prompt:</h1>
                    <p className="text-silver text-center text-xl">A prompt will go here once theyre in the db.</p>
                    <p className="text-silver text-center text-2xl">Time left: <span className="text-paprika">{formatTime(msLeft)}</span></p>
                </div>

                <h1 className="text-paprika text-2xl text-center pt-24">Today's Submissions</h1>
                                
            </>
        </Background>
    );
}