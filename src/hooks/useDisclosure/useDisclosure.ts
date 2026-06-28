import { useCallback, useState } from "react";

import type { Disclosure } from "./useDisclosure.types";

export default function useDisclosure(
    initialState = false
): Disclosure {

    const [isOpen, setIsOpen] = useState(initialState);

    const open = useCallback(() => {
        setIsOpen(true);
    }, []);

    const close = useCallback(() => {
        setIsOpen(false);
    }, []);

    const toggle = useCallback(() => {
        setIsOpen((prev) => !prev);
    }, []);

    const setOpen = useCallback((open: boolean) => {
        setIsOpen(open);
    }, []);

    return {
        isOpen,
        open,
        close,
        toggle,
        setOpen,
    };
}