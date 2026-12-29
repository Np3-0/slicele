import { supabase } from "../lib/supabase"

export const updateDataOnSupabase = async (table: string, uploadData: object, userId: number | undefined) => {
    if (!userId) return;

    const { error } = await supabase
        .from(table)
        .update(uploadData)
        .eq("id", userId);
    
    if (error) {
        alert("An error occurred. Please try again later");
        return;
    }

    alert("Data updated!");
    return;
}