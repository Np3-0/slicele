import { supabase } from "../lib/supabase"

export const uploadObjToSupabase = async (table: string, uploadData: Object) => {
    const { data, error }= await supabase
        .from(table)
        .insert(uploadData)
        .select();
    
    if (error) {
        console.log(error);
        return "error";
    }

    return "success";
}