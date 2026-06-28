import type { InputHTMLAttributes } from "react";

interface Props extends InputHTMLAttributes<HTMLInputElement> { }

export default function Input({
    className = "",
    ...props
}: Props) {
    return (
        <input
            className={[
                "h-12",
                "w-full",
                "rounded-2xl",
                "border",
                "border-gray-200",
                "px-4",
                "outline-none",
                "focus:border-blue-500",
                className,
            ].join(" ")}
            {...props}
        />
    );
}