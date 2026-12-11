import { useCallback, useEffect } from "react";
import { create } from "zustand";

type DialogStore = {
    openId: string | null;
    setOpen: (id: string, open: boolean) => void;
};

const useDialogStore = create<DialogStore>((set) => ({
    openId: null, 
    setOpen: (id, open) =>
        set((state) => {
            if (open) return { openId: id };
            return state.openId === id ? { openId: null } : state;
        }),
}));

export function useDialog(id: string) {
    const open = useDialogStore((state) => state.openId === id);
    const setStoreOpen = useDialogStore((state) => state.setOpen);

    const setOpen = useCallback(
        (value: boolean) => setStoreOpen(id, value),
        [id, setStoreOpen],
    );

    useEffect(() => () => setOpen(false), [setOpen]);

    return { open, setOpen };
}

export default useDialogStore;
