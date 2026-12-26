import { supabase } from "../lib/supabase"

export const getMostVotes = async (table: string, col: string) => {
    const { data: top, error: topError } = await supabase
    .from(table)
    .select(col)
    .order(col, { ascending: false })
    .limit(1)
    .maybeSingle();

    if (topError) {
        return "topError";
    }
    if (!top) return [];

    const max = (top as unknown as Record<string, number | null>)[col];
    if (max == null) return [];

    const { data, error } = await supabase
        .from(table)
        .select("*")
        .eq(col, max)

    if (error) {
        return "error";
    }
    
    return data;
}