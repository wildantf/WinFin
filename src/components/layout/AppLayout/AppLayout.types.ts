import type { ReactNode } from "react";

export interface AppLayoutProps {
    title: string;

    children: ReactNode;

    fab?: {
        visible?: boolean;
        onClick?: () => void;
    };
}