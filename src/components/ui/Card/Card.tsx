import type { HTMLAttributes } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> { }

export default function Card({
    className = "",
    children,
    ...props
}: CardProps) {
    return (
        <div
            className={[
                "rounded-3xl",
                "bg-white",
                "shadow-sm",
                "p-4",
                className,
            ].join(" ")}
            {...props}
        >
            {children}
        </div>
    );
}