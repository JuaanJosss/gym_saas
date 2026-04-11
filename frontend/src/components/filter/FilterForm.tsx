'use client'

import { useForm } from "react-hook-form"
import CustomInput from "../common/Inputs"
import { useRouter, useSearchParams } from "next/navigation"
import { FilterFormType } from "@/src/types/filter/filters.types"
import { FilterValidator } from "@/src/validator/forms.validator"
import * as Buttons from "../common/Buttons"
import { XMarkIcon } from "@heroicons/react/24/outline"
import { AnimatePresence, motion } from "motion/react"


export default function FilterForm({ route }: { route: string }) {
    const urlsearch = useSearchParams()
    const router = useRouter();
    const defaultValues: FilterFormType = { filter: '' }
    const url = new URLSearchParams(urlsearch.toString());
    const hasQuery = urlsearch.get('query')
    const { register, handleSubmit, formState: { errors }, reset } = useForm<FilterFormType>({ defaultValues })

    const handlerSubmit = (data: FilterFormType) => {
        if (!data.filter) { return router.push(route) }

        url.delete('cursor')
        url.delete('direction')
        url.delete('page')
        url.delete('limit')

        url.set('query', data.filter);

        router.push(`${route}&${url.toString()}`);
    }


    const resetForm = () => {
        reset()
        url.delete('query');
        router.push(route)
    }

    return (
        <>
            <div className="w-9/12">
                <form onSubmit={handleSubmit(handlerSubmit)} className="w-full flex items-center justify-around gap-4">
                    <CustomInput
                        activeLabel={false}
                        placeholder="Buscar por nombre, apellido o documento..."
                        id="membership-filter"
                        {...register("filter",
                            { pattern: { value: FilterValidator.regex, message: FilterValidator.message } }
                        )}
                        error={errors.filter} />
                    <Buttons.Search />
                    <AnimatePresence>
                        <div className="w-27.5 flex justify-center ">
                            <motion.button
                                className="bg-gray-500 p-2.5 rounded-lg flex hover:bg-gray-600 hover:cursor-pointer duration-300 transition-opacity  disabled:bg-gray-700 disabled:cursor-auto disabled:opacity-0 overflow-hidden"
                                disabled={hasQuery ? false : true}
                                onClick={resetForm}
                                type="button"
                                animate={{
                                    opacity: hasQuery ? 1 : 0,
                                    scale: hasQuery ? 1 : .3,
                                    width: hasQuery ? 'auto' : 0
                                }}
                                transition={{ duration: .1 }}>
                                Borrar <XMarkIcon className="size-6" />
                            </motion.button>
                        </div>
                    </AnimatePresence>
                </form>
            </div>
        </>

    )
}
