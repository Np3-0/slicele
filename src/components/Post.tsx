import type PostData from "../types/PostData";

interface PostProps {
    post: PostData
}

export default function Post({ post } : PostProps) {
    return (
        <div key={post.id} className="bg-charcoal rounded-lg p-4 pb-6">
            <h1 className="text-paprika text-2xl m-6">{post.title}</h1>
            <img src={post.img} className="mx-auto mt-6 max-w-11/12 rounded-lg mb-6"/>
            <a className="text-silver ml-6 pt-12 text-lg underline decoration-4" href={post.link} target="_blank">Check it out here!</a>
            <p className="bg-carbon text-silver rounded-lg my-4 p-4 max-w-11/12 mx-auto">{post.desc}</p>
            <button className="ml-4 px-8 py-4 rounded-lg mt-6 bg-paprika text-floral cursor-pointer hover:scale-[1.1] transition-transform">Votes: {post.votes}</button>
        </div>
    )
}