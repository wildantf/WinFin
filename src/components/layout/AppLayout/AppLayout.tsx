import Header from "../Header";
import BottomNavigation from "../../navigation/BottomNavigation";
import FAB from "../../navigation/FAB";

import type { AppLayoutProps } from "./AppLayout.types";

export default function AppLayout({
    title,
    children,
    fab,
}: AppLayoutProps) {
    return (
        <div className="mx-auto flex min-h-screen max-w-md flex-col bg-[var(--background)]">
            <Header title={title} />
            <main className="flex-1 overflow-y-auto p-4 pb-24">
                {children}
            </main>
            {fab?.visible !== false && (
                <FAB onClick={fab?.onClick} />
            )}
            <BottomNavigation />
        </div>
    );
}