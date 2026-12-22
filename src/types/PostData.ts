export default interface PostData {
    id: number;
    link: string;
    img: string;
    title: string;
    desc: string;
    votes: number;
    day: Date;
    user_id: string;
    voters: Array<string>
}