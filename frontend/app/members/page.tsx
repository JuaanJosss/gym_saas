import { BoxCompound } from "@/src/components/common/BoxCompound";
import * as Buttons from "@/src/components/common/Buttons";
import FilterForm from "@/src/components/filter/FilterForm";
import PaginatorButtons from "@/src/components/table/PaginatorButtons";
import TableCompound from "@/src/components/table/TableCompound";
import { TablesContent } from "@/src/data/TableContent";
import { routes } from "@/src/routes/routes";
import { getAllMembers } from "@/src/services/members.service";
import { QueryParamsType } from "@/src/types/common/common.types";
import { MemberType } from "@/src/types/members/members.type";
import { defaultParams } from "@/src/utils/router/getDefaultParams";
import { RouterValidator } from "@/src/utils/router/routerValidator.utils";

import { RowColor } from "@/src/utils/table/row-color.utils";
import { getTitlesLengthToSpan } from "@/src/utils/table/span-loader";

type Props = {
    searchParams: Promise<QueryParamsType>
}

export default async function Page({ searchParams }: Props) {
    const { limit, query, orderby, cursor, direction, sort, page } = await searchParams;

    const route = `${routes.MEMBERS.link}?${defaultParams}`

    RouterValidator({ values: { direction, limit, page, cursor }, route });

    const { data: members } = await getAllMembers({ limit, query, cursor, direction, orderby: orderby, sort });

    const spanLoader = getTitlesLengthToSpan(TablesContent.Members)

    return (
        <div className="h-screen flex flex-col">
            <BoxCompound.Box>
                <div className="flex justify-between items-center gap-4">
                    <FilterForm route={route} />
                    <Buttons.Add type="member_root" title="Crear Miembro" />
                </div>
            </BoxCompound.Box>
            <BoxCompound.Box classAdd="h-full flex-1 flex flex-col justify-between">
                <div className="overflow-x-auto w-full table-fixed table-scroll h-[70vh]">
                    <table className="w-full border-collapse table-fixed">
                        <TableCompound.Header content={TablesContent.Members} />
                        <TableCompound.Body>{members ? <TableContent members={members.data} /> : <TableCompound.RowLoader span={spanLoader} />}</TableCompound.Body>
                    </table>
                </div>
                <PaginatorButtons nextCursor={members?.nextCursor} prevCursor={members?.prevCursor} page={Number(page)} />
            </BoxCompound.Box >
        </div>
    )
}

function TableContent({ members }: { members: MemberType[] }) {
    return <>
        {members.map((m, i) => (
            <tr key={m.document} className={`${RowColor(i)}`}>
                <TableCompound.RowText text={m.document} />
                <TableCompound.RowText w="w-8/12" text={`${m.firstname} ${m.lastname}`} />
                <td>
                    <div className="flex justify-center gap-2">
                        <Buttons.Edit type="member_root" title={`Editar Miembro`} id={m.id} />
                        <Buttons.Delete id={m.id} type="member" />
                    </div>
                </td>
            </tr>
        ))}
    </>
} 