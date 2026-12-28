import { useState, useEffect } from "react"
import Background from "../Background"
import { supabase } from "../../lib/supabase";
import { type User, type EmailOtpType, type JwtPayload } from "@supabase/supabase-js";
import { checkUserStatus } from "../../utils/checkUserStatus";
import { useNavigate } from "react-router";

export default function Login() {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [email, setEmail] = useState("");
    const [claims, setClaims] = useState<JwtPayload | null>(null);
    const navigate = useNavigate();

    const params = new URLSearchParams(window.location.search);
    const hasTokenHash = params.get("token_hash");

    const [isVerifying, setIsVerifying] = useState(!!hasTokenHash);
    const [authErr, setAuthErr] = useState<string | null>(null);
    const [authSuccess, setAuthSuccess] = useState(false);

    useEffect(() => {
        // recheck params
        const params = new URLSearchParams(window.location.search);
        const token_hash = params.get("token_hash");
        const type = params.get("type");

        if (token_hash) {
            supabase.auth
                .verifyOtp({
                    token_hash,
                    type: (type as EmailOtpType) || "email"
                })
                .then(({ error }) => {
                    if (error) {
                        setAuthErr(error.message);
                    } else {
                        setAuthSuccess(true);
                        window.history.replaceState({}, document.title, "/");
                    }
                    setIsVerifying(false);
                })
        }

        supabase.auth.getClaims().then(({ data }) => {
            setClaims(data?.claims ?? null);
        });

        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange(() => {
            supabase.auth.getClaims().then(({ data }) => {
                setClaims(data?.claims ?? null);
            })
        })

        return subscription.unsubscribe();
    }, []);

    useEffect(() => {
        const checkUser = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            setUser(user);
            setIsLoading(false);
        };

        checkUser();

        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setUser(prev => (prev?.id === session?.user?.id ? prev : session?.user ?? null));
        });

        return () => subscription.unsubscribe();
    }, []);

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
                    navigate("/dashboard")
                }
            };
    
            checkStatus();
            return () => { isCancel = true; };
        }, [user?.id]);

    const handleLogin = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsLoading(true);
        
        const { error } = await supabase.auth.signInWithOtp({
            email,
            options: {
                emailRedirectTo: window.location.origin + "/dashboard",
            },

        })

        if (error) {
            alert(error.message);
        } else {
            alert("Check your email for a link!")
        }
        
        setIsLoading(false);
    }

    return (
        <Background>
            <>
                <h1 className="text-paprika climate-crisis-date text-4xl text-center pt-24">Login</h1>
                <p 
                    className="text-silver text-lg text-center mt-4"
                >
                    By continuing, you agree to our&nbsp;
                    <a href="/terms" className="text-paprika hover:underline decoration-4 cursor-pointer" target="_blank">Terms of Service</a>
                    &nbsp;and&nbsp;
                    <a href="/privacy" className="text-paprika hover:underline decoration-4 cursor-pointer" target="_blank">Privacy Policy</a>
                </p>
                <form className="bg-charcoal max-w-full lg:max-w-1/2 mx-3 lg:mx-auto mt-8 rounded-lg p-6 flex flex-col justify-center gap-4" onSubmit={(e) => handleLogin(e)}>
                    <label className="text-floral text-xl" htmlFor="email">Email</label>
                    <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="john@gmail.com"
                        required
                        className="bg-floral p-4 rounded-lg align-center text-lg"
                        
                    />
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="bg-paprika text-floral px-12 py-6 rounded-lg mt-3 mx-auto block text-2xl cursor-pointer hover:scale-[1.05] transition-transform"
                    >
                        {isLoading ? "Loading" : "Send Magic Link"}
                    </button>
                </form>
            </>
        </Background>
    )
}