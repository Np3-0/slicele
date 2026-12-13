interface BackgroundProps {
    children: React.ReactElement;
    className?: string;
}

export default function Background({ children, className = "" } : BackgroundProps) {
    return(
        <section className={`bg-carbon min-h-screen tracking-wide ${className}`}>
            {children}
        </section>
    );
}