import type { ButtonHTMLAttributes, ReactNode } from "react";

interface FloatingActionButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode;
    variant?: "primary" | "secondary" | "danger";
    fullWidth?: boolean;
    loading?: boolean;
}

export default function FloatingActionButton({
    children,
    variant = "primary",
    fullWidth = false,
    loading = false,
    className = "",
    disabled,
    ...props
}: FloatingActionButtonProps) {
    return (
        <button
            disabled={loading || disabled}
            className="bg-[var(--primary)]rounded-[var(--radius)] fixed bottom-4 right-4 p-4 text-white shadow-lg z-50 transition-colors hover:bg-[var(--primary-dark)] disabled:cursor-not-allowed disabled:opacity-50"
            {...props}>
            {loading ? "Loading..." : children}
        </button>
    );
}