import { Plus } from "lucide-react";

interface Props {
    onClick?: () => void;
}

export default function FAB({ onClick }: Props) {
    return (
        <button
            onClick={onClick}
            className="fixed
      bottom-8
      left-1/2
      z-50
      flex
      h-16
      w-16
      -translate-x-1/2
      items-center
      justify-center
      rounded-full
      bg-blue-600
      text-white
      shadow-lg
      transition-all
      duration-200
      active:scale-95
      "
        >
            <Plus size={28} />
        </button>
    );
}