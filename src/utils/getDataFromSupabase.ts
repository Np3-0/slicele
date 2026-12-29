import { supabase } from "../lib/supabase";

export const getDataFromSupabase = async (table: string, key: string, val: string, single: boolean) => {
    const query = supabase
        .from(table)
        .select("*")
        .eq(key, val);
    
    const { data, error } = single ? await query.maybeSingle(): await query;
    
    if (error) {
        console.log(error.message);
        return "error";
    }
    return data;
}