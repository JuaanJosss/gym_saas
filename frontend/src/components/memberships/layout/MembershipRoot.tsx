'use client'

import { MembershipCreateType, MembershipEnums, MembershipType } from "@/src/types/Memberships/memberships.type"
import { Inputs } from "../../common/Inputs"
import Buttons from "../../common/Buttons"
import { useForm } from "react-hook-form"
import { NumbersValidator, RequiredValidator } from "@/src/validator/forms.validator"
import { useEffect, useState } from "react"
import { MemberType } from "@/src/types/members/members.type"
import { getOneMember } from "@/src/services/members.service"
import useAlertContext from "@/src/contexts/AlertContext"
import { AnimatePresence, m, motion } from "motion/react"
import { createMembership, getMerbershipsTypes } from "@/src/services/memberships.service"
import { useModalContext } from "@/src/contexts/ModalContext"
import useAllRoutesVars from "@/src/hooks/useAllRoutesVars"

export default function MembershipRoot() {
    const { showAlert } = useAlertContext()
    const { close } = useModalContext()
    const { RouterRefresh } = useAllRoutesVars()
    const [member, setMember] = useState<MemberType | undefined>(undefined);
    const [isMemberExist, setIsMemberExist] = useState<boolean>(false);
    const [membershipTypes, setMembershipTypes] = useState<MembershipType[] | null>(null)

    const defaultValues: MembershipCreateType = {
        member_id: '',
        membership_id: '',
    }

    useEffect(() => {
        const fetchMembershipTypes = async () => {
            const mTypes = await getMerbershipsTypes();
            setMembershipTypes(mTypes)
        }

        fetchMembershipTypes()
        return () => { }
    }, [])

    const { register, handleSubmit, formState: { errors }, reset, trigger, getValues } = useForm({ defaultValues })

    const fetchMember = async () => {
        const isDocumentValid = await trigger('member_id')
        if (!isDocumentValid) return

        const doc = getValues('member_id')
        const response = await getOneMember(doc.toString())
        if (!response) {
            setMember(undefined)
            setIsMemberExist(true)
            return;
        }

        setIsMemberExist(false);
        return setMember(response);
    }

    const handlerSubmit = async (data: MembershipCreateType) => {
        try {
            const { message } = await createMembership({ member_id: member!.id, membership_id: data.membership_id });;
            showAlert({ type: 'success', text: message });
            close();
            RouterRefresh()
        } catch (error: any) {
            showAlert({ type: 'error', text: error.data?.message })
        }
        reset();
    }

    return (
        <>
            <form onSubmit={handleSubmit(handlerSubmit)} className="flex flex-col gap-4">
                <div>
                    <div className="flex gap-1 items-end">
                        <Inputs.CustomInput
                            id="document"
                            placeholder="Documento del miembro"
                            activeLabel label="Documento del miembro" type="text" error={errors.member_id}
                            {...register('member_id', {
                                required: RequiredValidator,
                                pattern: { value: NumbersValidator.regex, message: NumbersValidator.message }
                            })} />
                        <Buttons.Search type={'button'} onClick={fetchMember} />
                    </div>
                    <AnimatePresence>
                        <div className="text-xl">
                            {isMemberExist && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.2 }}
                                    className="min-w-auto my-1 flex">
                                    <p className="text-red-500 border rounded-md border-red-500 font-semibold min-w-auto px-2">El miembro no existe</p>
                                </motion.div>
                            )}
                            {member && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.2 }}
                                    className="my-1">
                                    <p className="font-semibold capitalize px-2"> <span className="text-gray-600">{'miembro'}<br /></span>{member.firstname} {member.lastname}</p>
                                </motion.div>
                            )}
                        </div>
                    </AnimatePresence>
                </div>
                <Inputs.CustomSelect
                    disabled={isMemberExist || !member}
                    id="membership_id"
                    placeholder="Selecciona tipo de membresía"
                    activeLabel label="Tipo de membresía"
                    error={errors.membership_id}
                    {...register('membership_id', { required: RequiredValidator })}>
                    {membershipTypes ? membershipTypes.map(t => (
                        <option key={t.id} value={t.id}>{t.membership_type.replace('_', ' ')}</option>
                    )) : <option>Cargando...</option>}
                </Inputs.CustomSelect>
                <Buttons.Submit text="Crear membresía" />
            </form>


        </>
    )
}
