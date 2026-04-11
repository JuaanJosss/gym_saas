'use client'

import * as Buttons from "../../common/Buttons"
import { useRouter } from "next/navigation"
import { useModalContext } from "@/src/contexts/ModalContext"
import { FnDeleteMap, FnDeleteMapT } from "@/src/maps/DeleteFunctionMap"

export type DeleteProps = {
    id: number;
    type: FnDeleteMapT
}


export default function DeleteData({ id, type }: DeleteProps) {
    const router = useRouter()
    const { close, setLoading } = useModalContext()
    const fn = FnDeleteMap[type]

    const handlerForm = async () => {
        setLoading(true);
        const response = await fn(id)

        if (response === 200) {
            setLoading(false);
            close()
            router.refresh()
        }
    }

    return (
        <form onSubmit={() => handlerForm()}>
            <p className="text-2xl text-center font-semibold w-8/12 mx-auto">El dato no podrá recuperarse si es eliminado. <br />¿Desea eliminarlo?</p>
            <div className="flex w-full justify-between">
                <Buttons.Submit text='Confirmar' />
                <Buttons.CancelTransaction />
            </div>
        </form>
    )
}
