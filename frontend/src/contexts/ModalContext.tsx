import React from 'react'

export type ModalOptions = {
    title?: string,
    content: () => React.ReactNode
}

type ModalContextType = {
    modal: ModalOptions | null;
    isOpen: boolean;
    open: (options: ModalOptions) => void;
    close: () => void;
}

export const ModalContext = React.createContext<ModalContextType | undefined>(undefined);

export const useModalContext = () => {
    const context = React.useContext(ModalContext);
    if (!context) {
        throw new Error("useModalContext must be used within a ModalProvider");
    }
    return context;
}