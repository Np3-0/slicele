import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { supabase } from "../../lib/supabase";
import { checkUserStatus } from "../../utils/checkUserStatus";
import type { User } from "@supabase/supabase-js";
import type UserData from "../../types/UserData";
import Background from "../Background";
import Navbar from "../Navbar";
import { getDateRange } from "../../utils/getDateRange";
import ArchiveBlock from "../ArchiveBlock";

export default function Archive() {
    const [user, setUser] = useState<User | null>(null);
    const [userData, setUserData] = useState<UserData | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [dateRange, setDateRange] = useState<string[]>([]);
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

    // gets date range for archive (aka past week)
    useEffect(() => {
        const today = new Date().toISOString().slice(0, 10);
        const weekAgoDate = new Date(today);
        weekAgoDate.setUTCDate(weekAgoDate.getUTCDate() - 7);
        const weekAgo = weekAgoDate.toISOString().slice(0, 10);
        
        setDateRange(getDateRange(weekAgo, today));
    }, []);

    if (isLoading || !userData) return <p className="text-2xl text-center text-paprika">Loading...</p>;

    return (
        <Background>
            <>
                <Navbar img={userData.img} />
                <h1 className="text-paprika text-4xl text-center pt-24 lg:pt-36">Archive</h1>
                <div className="bg-charcoal max-w-full lg:max-w-1/2 mx-3 lg:mx-auto mt-12 rounded-lg p-6 flex flex-col justify-center gap-4 mb-12">
                    <p className="text-silver text-center text-xl">View all projects for the past week! All dates are in UTC Time.</p>
                </div>
                {dateRange.map((date) => (
                    <ArchiveBlock date={date}/>
                ))}
                <h1 className="text-paprika mt-8 pb-12 text-2xl text-center">Sorry, all data past this date has been deleted for storage reasons.</h1>
            </>
        </Background>
    )
}