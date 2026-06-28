import { House, Clock3, Settings } from "lucide-react";
import { NavLink } from "react-router-dom";

const items = [
    {
        to: "/",
        icon: House,
        label: "Home",
    },
    {
        to: "/history",
        icon: Clock3,
        label: "History",
    },
    {
        to: "/setting",
        icon: Settings,
        label: "Setting",
    },
];

export default function BottomNavigation() {
    return (
        <nav className="fixed bottom-0 left-1/2 z-40 flex h-16 w-full max-w-md -translate-x-1/2 border-t border-gray-200 bg-white">
            {items.map((item) => {
                const Icon = item.icon;

                return (
                    <NavLink
                        key={item.to}
                        to={item.to}
                        className={({ isActive }) =>
                            [
                                "flex flex-1 flex-col items-center justify-center gap-1 text-xs transition-colors",
                                isActive
                                    ? "text-blue-600"
                                    : "text-gray-400",
                            ].join(" ")
                        }
                    >
                        <Icon size={22} />

                        <span>{item.label}</span>
                    </NavLink>
                );
            })}
        </nav>
    );
}