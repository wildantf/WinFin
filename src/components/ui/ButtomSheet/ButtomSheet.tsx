import * as Dialog from "@radix-ui/react-dialog";

import type { BottomSheetProps } from "./ButtomSheet.types";

export default function BottomSheet({
    disclosure,
    title,
    children
}: BottomSheetProps) {
    return (
        <Dialog.Root
            open={disclosure.isOpen}
            onOpenChange={disclosure.setOpen}>
            <Dialog.Portal>
                <Dialog.Overlay
                    className="
                        fixed
                        inset-0
                        z-50
                        bg-black/40
                        data-[state=open]:animate-in
                        data-[state=closed]:animate-out
                    "
                />

                <Dialog.Content
                    className="
                        fixed
                        bottom-0
                        left-1/2
                        z-50
                        flex
                        w-full
                        max-w-md
                        -translate-x-1/2
                        flex-col
                        rounded-t-3xl
                        bg-white
                        p-5
                        shadow-xl
                    ">
                    <div className="mx-auto mb-4 h-1.5 w-14 rounded-full bg-gray-300" />
                    <Dialog.Title className="mb-5 text-lg font-semibold">
                        {title}
                    </Dialog.Title>
                    {children}
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    );
}