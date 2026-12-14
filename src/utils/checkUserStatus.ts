import type { User } from "@supabase/supabase-js"
import { supabase } from "../lib/supabase"

export const checkUserStatus = async (user: User) => {
    if (user.email == null) return;

    const { data, error } = await supabase
        .from("users")
        .select("*")
        .eq("email", user.email)
        .maybeSingle()

    if (error) {
        console.log("Database error: " + error.message);
        return "error";
    } else if (data) {
        console.log("this db exists, do something with it.");
        return "there";
    } else {
        return "missing";
    }
}