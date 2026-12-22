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
    if (voters.includes(user_id)) {
        alert("You already voted on this post");
        return null;
    }

    const { data, error } = await supabase
        .from("posts")
        .update({
            votes: (post.votes ?? 0) + 1,
            voters: [...voters, user_id],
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