import { supabase } from "../lib/supabase";
import type PostData from "../types/PostData";

export const updatePostVotes = async (post: PostData, user_id: string, e: React.MouseEvent<HTMLButtonElement>): Promise<PostData | null> => {
    e.preventDefault();
    e.stopPropagation();
    const voters = post.voters ?? [];

    if (post.user_id === user_id) {
        alert("You can't vote on your own post");
        return null;
    }
    
    // checks to see whether user has voted already
    const hasVoted = voters.includes(user_id);
    const newVotes = hasVoted ? voters.filter(id => id !== user_id) : [...voters, user_id]; 

    const { data, error } = await supabase
        .from("posts")
        .update({
            votes: (post.votes ?? 0) + (hasVoted ? -1 : 1),
            voters: newVotes,
        })
        .eq("id", post.id)
        .select()
        .maybeSingle();

    if (error) {
        alert("Error updating post votes");
        console.log(error);
        return null;
    }
    if (!data) {
        alert("Nothing updated.");
        return null;
    }
    return data as PostData;
};