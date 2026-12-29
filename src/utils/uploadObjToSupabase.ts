import { supabase } from "../lib/supabase"

export const uploadObjToSupabase = async (table: string, uploadData: Object) => {
    const { error }= await supabase
        .from(table)
        .insert(uploadData)
        .select();
    
    if (error) {
        return "error";
    }

    return "success";
}