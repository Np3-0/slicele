import { useNavigate } from "react-router"

interface ButtonLinkProps {
    text: string;
    onClick: string;
    className?: string;
}

export default function ButtonLink({ text, onClick, className } : ButtonLinkProps) {
    const navigate = useNavigate();

    return (
        <button
            className={`bg-paprika text-floral px-12 py-6 rounded-lg mt-12 pb-6 mx-3 lg:mx-auto block text-2xl cursor-pointer hover:scale-[1.05] transition-transform ${className}`}
            onClick={() => navigate(onClick)}
        >
            {text}
        </button>
    )
}