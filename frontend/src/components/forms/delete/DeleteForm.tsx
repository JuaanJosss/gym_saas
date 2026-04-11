'use client'

import { deleteMember } from '@/src/services/members.service'
import * as Buttons from '../../common/Buttons'

export default function DeleteForm({ id }: { id: number }) {
    const handlerForm = async () => {
        const response = await deleteMember(id)
    }

    return (
        <form action={handlerForm}>


            <Buttons.Submit text='Confirmar' />
        </form>
    )
}
