import { supabase } from "../lib/supabase"

export const getPosts = async (date: string) => {
    const { data, error } = await supabase
        .from("posts")
        .select("*")
        .eq("day", date)
    
    if (error) {
        console.log(error.message);
        return "error";
    } else {
        console.log(data);
        return data;
    }
}