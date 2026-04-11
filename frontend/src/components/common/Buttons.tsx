"use client"

import { useModalContext } from "@/src/contexts/ModalContext"
import { ArrowLeftEndOnRectangleIcon, MagnifyingGlassIcon, PencilIcon, PlusIcon, TrashIcon } from "@heroicons/react/24/outline"
import Link from "next/link"
import { ComponentsMapType, MODAL_COMPONENTS } from "../../maps/ComponentsMap"
import DeleteData, { DeleteProps } from "../forms/delete/DeleteData"
import useAlertContext from "@/src/contexts/AlertContext"
import MembersCreateForm from "../../content-pages/members/forms/CreateForm"


type OpenModalValuesType = {
    type: ComponentsMapType,
    title: string,
    id?: number
}

export function Search() {
    return (
        <button
            type='submit'
            title="Buscar"
            className='p-2.5 bg-gray-300 rounded-md hover:cursor-pointer hover:bg-gray-400 transition-colors duration-300 text-black flex gap-2 items-center'>
            Buscar
            <MagnifyingGlassIcon className="size-6" />
        </button>
    )
}


export function Submit({ text }: { text: string }) {
    return (
        <div className="flex justify-center mt-4">
            <button
                title={text}
                type='submit'
                className='p-2.5 w-full bg-emerald-600 rounded-md hover:cursor-pointer font-bold text-xl text-white hover:bg-emerald-700 transition-colors duration-300'>
                {text}
            </button>
        </div>

    )
}
export function Add({ type, title }: OpenModalValuesType) {
    const { open } = useModalContext()

    const Component = MODAL_COMPONENTS[type]

    const handlerClick = () => {
        open({ content: () => <Component />, title })
    }

    return (
        <button
            title="Añadir"
            aria-placeholder="Añadir"
            onClick={handlerClick}
            className="p-2.5 bg-emerald-600 rounded-md hover:cursor-pointer hover:bg-emerald-800 transition-colors duration-300 text-white flex gap-1 items-center font-semibold">
            Añadir
            <PlusIcon className='size-6' />
        </button>
    )
}

export function Edit({ type, title, id }: OpenModalValuesType) {
    const { open } = useModalContext()

    const Component = MODAL_COMPONENTS[type]

    const handleButton = () => {
        open({ content: () => <Component id={id} />, title })
    }

    return (
        <button
            onClick={() => handleButton()}
            aria-placeholder="Editar"
            title="Editar"
            className="p-2.5 bg-blue-500 rounded-md hover:cursor-pointer hover:bg-blue-600 transition-colors duration-300 text-white flex gap-1 items-center font-semibold">
            Editar
            <PencilIcon className="size-6" />
        </button>
    )
}

export function Delete({ id, type }: DeleteProps) {
    const { open } = useModalContext()

    const handleButton = () => {
        open({ content: () => <DeleteData id={id!} type={type} /> })
    }


    return (
        <button
            onClick={() => handleButton()}
            aria-placeholder="Eliminar"
            title="Eliminar"
            type="button"
            className="p-2.5 bg-red-500 rounded-md hover:cursor-pointer hover:bg-red-900 transition-colors duration-300 text-white flex gap-1 items-center font-semibold">
            <TrashIcon className="size-6" />
        </button>
    )
}



export function CancelTransaction() {
    // const { close } = useModalContext()


    return (
        <div className="flex items-center justify-center">
            <button type="button"
                onClick={() => close()}
                className="p-2.5 w-full bg-red-600 rounded-md hover:cursor-pointer font-bold text-xl hover:bg-red-900 transition-colors duration-300">
                Cancelar
            </button>
        </div>
    )
}


export function Back({ route }: { route: string }) {

    return (
        <Link
            title="Volver"
            aria-placeholder="Volver"
            href={route}
            className="flex items-center gap-2 text-letter-primary hover:text-letter-primary/40 transition-colors duration-300">
            <ArrowLeftEndOnRectangleIcon className="size-6" />
            Volver
        </Link>
    )
}



export default {
    Add,
    Back,
    CancelTransaction,
    Delete,
    Edit,
    Search,
    Submit,
}
