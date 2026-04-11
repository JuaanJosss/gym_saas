import { BoxCompound } from "@/src/components/common/BoxCompound";
import FilterForm from "@/src/components/filter/FilterForm";

import PaginatorButtons from "@/src/components/table/PaginatorButtons";
import TableCompound from "@/src/components/table/TableCompound";
import { limitDefault, numberLimitDefault, numberPageDefault, pageDefault, routes } from "@/src/routes/routes";
import { getAllMerberships } from "@/src/services/memberships.service";
import { MembershipsType } from "@/src/types/Memberships/memberships.type";
import { getStatusBgColor } from "@/src/utils/membership/getColorStatus.utils";
import { RouterValidator } from "@/src/utils/routerValidator.utils";

type Props = {
    searchParams: Promise<{ page?: string, limit?: string, sortBy?: string, query?: string }>
}

export default async function Page({ searchParams }: Props) {
    const { page, limit, query, sortBy } = await searchParams


    const route = `${routes.MEMBERSHIPS.link}?${pageDefault}&${limitDefault}`
    RouterValidator(page, route);
    RouterValidator(limit, route);

    const memberships = await getAllMerberships(page ?? `${numberPageDefault}`, limit ?? `${numberLimitDefault}`, query)

    const membershipsTitle = ['Documento', 'Nombre', 'Tipo de membresía', 'Estado', 'Dia de inicio', 'Dia de Expiración', 'Días usados'];
    return (
        <div className="h-[98dvh] flex flex-col">
            <BoxCompound.Box>
                <FilterForm />
            </BoxCompound.Box>
            <BoxCompound.Box classAdd="h-full flex-1 flex flex-col justify-between">
                <TableCompound.Table >
                    <TableCompound.Header titles={membershipsTitle} />
                    <TableCompound.Column >
                        {memberships && <MembershipsList memberships={memberships.data} />}
                    </TableCompound.Column>
                </TableCompound.Table>
                {/* <PaginatorButtons page={Number(page)} /> */}
            </BoxCompound.Box >
        </div>
    )
}


function MembershipsList({ memberships }: { memberships: MembershipsType[] }) {
    return (
        <>
            {memberships.map((d, i) => (
                <tr key={d.member_document}>
                    <td className=" p-2 text-center">{d.member_document}</td>
                    <td className="p-2 text-center">{`${d.member_firstname} ${d.member_lastname}`}</td>
                    <td className="p-2 text-center">{d.membership_type}</td>
                    <td className="p-2 text-center"><span className={`${getStatusBgColor(d.status)} p-1 rounded-lg font-semibold`} >{d.status}</span></td>
                    <td className="p-2 text-center">{d.star_date}</td>
                    <td className="p-2 text-center">{`${d.end_date ?? 'No Aplica'}`}</td>
                    <td className="p-2 text-center">{`${d.days_used ?? 'No Aplica'}`}</td>
                </tr>
            ))}
        </>
    )
}