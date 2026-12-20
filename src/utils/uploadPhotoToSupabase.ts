import { supabase } from "../lib/supabase"

export const uploadPhotoToSupabase = async (bucket: string, path: string, file: File) => {
    const { error } = await supabase.storage
        .from(bucket)
        .upload(path, file);
    
    if (error) {
        console.log(error.message);
        return "";
    }
    return "success";
}