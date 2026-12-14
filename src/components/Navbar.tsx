import type { User } from "@supabase/supabase-js";

interface NavbarProps {
    user: User | null;
}

export default function Navbar({ user } : NavbarProps) {
    return (
        <nav className="bg-paprika sticky p-8">
            <ul className="flex flex-row gap-x-12 justify-center text-xl">
                <li className={`text-floral ${window.location.pathname == "/dashboard" ? "underline" : ""}`}><a href="/dashboard">Dashboard</a></li>
                <li className={`text-floral ${window.location.pathname == "/create" ? "underline" : ""}`}><a href="/create">Create</a></li>
                <li className={`text-floral ${window.location.pathname == "/archive" ? "underline" : ""}`}><a href="/archive">Archive</a></li>
            </ul>
        </nav>
    );
}