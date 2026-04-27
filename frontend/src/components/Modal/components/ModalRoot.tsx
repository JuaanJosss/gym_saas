'use client'

import { useModalContext } from "@/src/contexts/ModalContext";
import { useEffect, useRef } from "react";
import { Titles } from "../../common/Titles";
import { XMarkIcon } from "@heroicons/react/16/solid";
import { AnimatePresence, motion } from "motion/react";

export function ModalRoot() {
    const { modal, close } = useModalContext();
    const dialogRef = useRef<HTMLDialogElement>(null);


    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (modal) { dialog.showModal() }
    }, [modal])

    return (
        <AnimatePresence
            onExitComplete={() => {
                if (!modal) dialogRef.current?.close();
            }}>
            {modal && (
                <motion.dialog
                    key='modal-native'
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    role="dialog"
                    aria-modal
                    ref={dialogRef}
                    onClose={close}
                    onClick={(e) => { if (e.target === dialogRef.current) close() }}
                    className='fixed inset-0 h-screen w-screen max-w-none max-h-none backdrop-filter backdrop-blur-lg bg-black/20 m-0 p-0'>
                    <motion.div
                        initial={{ scale: 0.1, opacity: 0, x: "125%", y: "-75%" }}
                        animate={{ scale: 1, opacity: 1, x: "0%", y: "0%" }}
                        exit={{ scale: 0.1, opacity: 0, x: "125%", y: "-75%", }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className='absolute top-1/2 left-1/2 -translate-x-1/2 bg-white -translate-y-1/2 w-4/12 p-5 rounded-md'>
                        <div className='relative'>
                            <div className='flex justify-end'>
                                <Closer />
                            </div>
                            {modal.title && (
                                <div className='absolute -top-15 right-2.5/4  bg-white px-4 py-1 rounded-md'>
                                    <Titles.Three title={modal.title} />
                                </div>
                            )}
                        </div>
                        <div className='p-5 overflow-auto'>{modal.content()}</div>
                    </motion.div>
                </motion.dialog>
            )}
        </AnimatePresence>
    )
}


export function Closer() {
    const { close } = useModalContext()
    return (
        <button
            title='Cerrar'
            type='button'
            onClick={() => close()}
            className='hover:cursor-pointer text-black hover:text-black/70 transition-all duration-300 p-1 rounded-full '
            aria-placeholder='Cerrar'>
            <XMarkIcon className='size-9' />
        </button>
    )
}

