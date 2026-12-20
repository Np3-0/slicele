import { supabase } from "../lib/supabase"

export const checkIfUserUploaded = async (table: string, uuid: string) => {
    const today = new Date().toISOString().slice(0, 10);
    const { data, error } = await supabase
        .from(table)
        .select("id")
        .eq("day", today)
        .eq("user_id", uuid)
        .maybeSingle()
    
    if (error) {
        alert("An error occurred. Please try again.");
        console.error(error.message);
        return;
    }
    return data !== null;
}