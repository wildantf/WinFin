import type { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode;

    variant?: "primary" | "secondary" | "danger";

    fullWidth?: boolean;

    loading?: boolean;
}

export default function Button({
    children,
    variant = "primary",
    fullWidth = false,
    loading = false,
    className = "",
    disabled,
    ...props
}: ButtonProps) {

    return (
        <button
            disabled={loading || disabled}
            className="bg-[var(--primary)]rounded-[var(--radius)]"
            {...props}
        >
            {loading ? "Loading..." : children}
        </button>
    );
}