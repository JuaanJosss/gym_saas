'use client'

import { MemberAddType, MemberType } from "@/src/types/members/members.type"
import { useForm } from "react-hook-form"
import { Inputs } from "../../common/Inputs"
import * as Buttons from "../../common/Buttons"
import { FullnameValidator, NumbersValidator, RequiredValidator } from "@/src/validator/forms.validator"
import { createMember } from "@/src/services/members.service"
import { useModalContext } from "@/src/contexts/ModalContext"
import useAlertContext from "@/src/contexts/AlertContext"
import useAllRoutesVars from "@/src/hooks/useAllRoutesVars"

export default function MembersCreateForm({ memberData }: { memberData?: MemberType }) {
    const { router } = useAllRoutesVars()
    const { close } = useModalContext()
    const { showAlert } = useAlertContext()
    const defaultValues: MemberAddType = {
        document: '',
        firstname: '',
        lastname: ''
    }

    const { register, handleSubmit, reset, formState: { errors } } = useForm<MemberAddType>({ defaultValues })

    const handlerSubmit = async (body: MemberAddType) => {
        try {
            const { message } = await createMember(body);
            showAlert({ type: 'success', text: message });
            close();
            router.refresh();
        } catch (error: any) {
            showAlert({ type: 'error', text: error.data?.message })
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
