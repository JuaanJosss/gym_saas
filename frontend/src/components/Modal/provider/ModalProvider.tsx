"use client"

import { ModalContext, ModalOptions } from '@/src/contexts/ModalContext';
import { useCallback, useRef, useState } from 'react';
import { ModalRoot } from '../components/ModalRoot';

export default function ModalProvider({ children }: { children: React.ReactNode }) {
    const [modal, setModal] = useState<ModalOptions | null>(null)

    const open = useCallback((option: ModalOptions) => { setModal(option); }, [])
    const close = useCallback(() => setModal(null), [])




    return (
        <ModalContext.Provider value={{ open, close, isOpen: !!modal, modal }}>
            {children}
            <ModalRoot />
        </ModalContext.Provider>
    )
}








