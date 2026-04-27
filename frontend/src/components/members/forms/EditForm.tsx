'use client'

import { MemberType } from "@/src/types/members/members.type"
import { useForm } from "react-hook-form"
import { Inputs } from "../../common/Inputs"
import * as Buttons from "../../common/Buttons"
import { FullnameValidator, NumbersValidator, RequiredValidator } from "@/src/validator/forms.validator"
import { updateMember } from "@/src/services/members.service"
import { useModalContext } from "@/src/contexts/ModalContext"
import { useRouter } from "next/navigation"

export default function MemberEditForm({ memberData }: { memberData: MemberType }) {
    const { close } = useModalContext()
    const router = useRouter()
    const { id, document, firstname, lastname } = memberData;

    const defaultValues: MemberType = {
        id,
        document,
        firstname,
        lastname
    }

    const { register, handleSubmit, reset, formState: { errors } } = useForm<MemberType>({ defaultValues })

    const handlerSubmit = async (data: MemberType) => {
        const response = await updateMember(data)
        if (response === 200) {
            close();
            router.refresh()
        }
    }

    return (
        <>
            <form onSubmit={handleSubmit(handlerSubmit)} className="md:w-10/12 mx-auto h-full my-auto flex flex-col justify-center gap-2">
                <Inputs.CustomInput
                    id="document"
                    placeholder="Documento"
                    label="Documento"
                    {...register('document', {
                        required: RequiredValidator,
                        pattern: { value: NumbersValidator.regex, message: NumbersValidator.message }
                    })}
                    error={errors.document} />
                <Inputs.CustomInput
                    id="firstname"
                    placeholder="Nombre"
                    label="Nombre"
                    {...register('firstname', {
                        required: RequiredValidator,
                        pattern: { value: FullnameValidator.regex, message: FullnameValidator.message }
                    })}
                    error={errors.firstname} />
                <Inputs.CustomInput
                    id="lastname"
                    placeholder="Apellido"
                    label="Apellido"
                    {...register('lastname', {
                        required: RequiredValidator,
                        pattern: { value: FullnameValidator.regex, message: FullnameValidator.message }
                    })}
                    error={errors.lastname} />
                <Buttons.Submit text={memberData ? 'Actualizar datos' : 'Crear miembro'} />
            </form>

        </>
    )
}
