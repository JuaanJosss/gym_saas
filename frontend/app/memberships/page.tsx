import { BoxCompound } from "@/src/components/common/BoxCompound";
import * as Buttons from "@/src/components/common/Buttons";
import FilterForm from "@/src/components/filter/FilterForm";

import PaginatorButtons from "@/src/components/table/PaginatorButtons";
import TableCompound from "@/src/components/table/TableCompound";
import { TablesContent } from "@/src/data/TableContent";
import { routes } from "@/src/routes/routes";
import { getMerberships } from "@/src/services/memberships.service";
import { QueryParamsType } from "@/src/types/common/common.types";
import { MembershipsMemberType } from "@/src/types/Memberships/memberships.type";
import { dateTransform } from "@/src/utils/dates/date-transform.utils";
import { dateFormatComplete } from "@/src/utils/formatters";
import { getStatusBgColor } from "@/src/utils/membership/getColorStatus.utils";
import { defaultParams } from "@/src/utils/router/getDefaultParams";
import { RouterValidator } from "@/src/utils/router/routerValidator.utils";
import { getTitlesLengthToSpan } from "@/src/utils/table/span-loader";

type Props = {
    searchParams: Promise<QueryParamsType>
}

export default async function Page({ searchParams }: Props) {
    const { page, limit, query, orderby, cursor, direction, sort } = await searchParams

    const route = `${routes.MEMBERSHIPS.link}?${defaultParams}`
    RouterValidator({ values: { direction, limit, page, cursor }, route });

    const memberships = await getMerberships({ limit, query, cursor, direction, orderby: orderby, sort })

    const spanLoader = getTitlesLengthToSpan(TablesContent.Membership)
    return (
        <div className="h-screen flex flex-col">
            <BoxCompound.Box>
                <div className="flex justify-between items-center gap-4">
                    <FilterForm route={route} />
                    <Buttons.Add type="membership_root" title="Crear Membresía" />
                </div>
            </BoxCompound.Box>
            <BoxCompound.Box classAdd="h-full flex-1 flex flex-col justify-between">
                <div className="overflow-x-auto w-full table-fixed table-scroll h-[70vh]">
                    <table className="w-full border-collapse table-fixed">
                        <TableCompound.Header content={TablesContent.Membership} />
                        <TableCompound.Body>{memberships ? <MembershipsList memberships={memberships.data} /> : <TableCompound.RowLoader span={spanLoader} />}
                        </TableCompound.Body>
                    </table>
                </div>
                <PaginatorButtons nextCursor={memberships?.nextCursor} prevCursor={memberships?.prevCursor} page={Number(page)} />
            </BoxCompound.Box >
        </div>
    )
}

function MembershipsList({ memberships }: { memberships: MembershipsMemberType[] }) {
    return (
        <>
            {memberships.map((d, i) => (
                <tr key={i}>
                    <td className="p-2 text-center">{d.member_document}</td>
                    <td className="p-2 text-center capitalize">{`${d.member_firstname} ${d.member_lastname}`}</td>
                    <td className="p-2 text-center">{d.membership_type.replace('_', ' ')}</td>
                    <td className="p-2 text-center"><span className={`${getStatusBgColor(d.status)} block font-semibold max-w-6/12 mx-auto p-0.5 rounded-lg`} >{d.status}</span></td>
                    <td className="p-2 text-center">{`${dateTransform(d.end_date) ?? 'No Aplica'}`}</td>
                    <td className="p-2 text-center">{`${d.days_used ?? 'No Aplica'}`}</td>
                </tr>
            ))}
        </>
    )
}