import type { ReactNode } from "react";
import type { Disclosure } from "../../../hooks/useDisclosure";

export interface BottomSheetProps {
    title: string;
    children: ReactNode;
    disclosure: Disclosure
}