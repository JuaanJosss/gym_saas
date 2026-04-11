'use client'

import { ModalOptions, useModalContext } from "@/src/contexts/ModalContext";
import { useEffect, useRef, useState } from "react";
import { Titles } from "../../common/Titles";
import { XMarkIcon } from "@heroicons/react/16/solid";

export function ModalRoot() {
    const { modal, close } = useModalContext();
    const [activeModal, setActiveModal] = useState<ModalOptions | null>(null);
    const dialogRef = useRef<HTMLDialogElement>(null);


    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        // dialog.ontransitioncancel()
        if (modal) {
            setActiveModal(modal)
            dialog.showModal();
        }
        else {
            dialog.close()
        }


    }, [modal])



    if (!modal) return <></>;

    return (
        <dialog
            role="dialog"
            aria-modal
            ref={dialogRef}
            onClose={close}
            onClick={(e) => { if (e.target === dialogRef.current) close() }}
            className='fixed inset-0 h-screen w-screen max-w-none max-h-none backdrop-filter backdrop-blur-lg bg-black/20 m-0 p-0'>
            <div className='absolute top-1/2 left-1/2 -translate-x-1/2 bg-white -translate-y-1/2 w-4/12 p-5 rounded-md'>
                <div className='relative'>
                    <div className='flex justify-end'>
                        <Closer />
                    </div>
                    {modal.title && (
                        <div className='absolute top-5 left-3'>
                            <Titles.Three title={modal.title} />
                        </div>
                    )}
                </div>
                <div className='p-5 overflow-auto'>{modal.content()}</div>
            </div>
        </dialog>
    )
}


export function Closer() {
    const { close } = useModalContext()
    return (
        <button
            title='Cerrar'
            type='button'
            onClick={() => close()}
            className='hover:cursor-pointer text-black hover:text-black/70 transition-all duration-300 p-1 bg-gray-200 rounded-full hover:rotate-180'
            aria-placeholder='Cerrar'>
            <XMarkIcon className='size-9' />
        </button>
    )
}