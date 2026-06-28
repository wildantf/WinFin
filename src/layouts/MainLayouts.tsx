import { Outlet } from "react-router-dom";
import BottomNavigation from "../components/navigation/BottomNavigation/BottomNavigation";

export default function MainLayout() {
    return (
        <div className="min-h-screen bg-slate-100">
            <div className="mx-auto flex min-h-screen max-w-md flex-col bg-white shadow-lg">
                <main className="flex-1 overflow-y-auto">
                    <Outlet />
                </main>

                <BottomNavigation />
            </div>
        </div>
    );
}