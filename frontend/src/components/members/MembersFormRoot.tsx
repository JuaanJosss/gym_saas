'use client'

import MembersCreateForm from "@/src/components/members/forms/CreateForm";
import MemberEditForm from "@/src/components/members/forms/EditForm";
import { getOneMember } from "@/src/services/members.service";
import { MemberType } from "@/src/types/members/members.type";
import { useEffect, useState } from "react";

export default function MembersFormRoot({ id }: { id?: MemberType['id'] }) {
    const [member, setMember] = useState<MemberType | null | undefined>(null)
    const [loading, setLoading] = useState(!!id)

    useEffect(() => {
        if (!id) return

        const fetchData = async () => {
            const data = await getOneMember(id);
            setMember(data)
            setLoading(false)
        }

        fetchData();
    }, [id])

    if (loading) return <p>Cargando...</p>

    if (member && id) return <MemberEditForm memberData={member} />

    return <MembersCreateForm />
}