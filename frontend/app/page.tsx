import { dateFormatMonth } from "@/src/utils/formatters";
import { getYesterday } from "@/src/utils/dates/date-transform.utils";

import { BoxCompound } from "@/src/components/common/BoxCompound";
import { todayTotal, totalOfKindSales, valuesData } from "@/src/data/prototype.data";
import BoxChartProviderContainer from "@/src/components/charts/provider/ChartboxProvider";

export default function MainPage() {
    return (
        <BoxCompound.Container cols="grid-cols-4" classAdd="min-h-screen">
            <BoxCompound.Box grid_span="col-span-1">
                <BoxCompound.Content>
                    <BoxCompound.Title title={`Ganancias del ${getYesterday().getDate()} de ${dateFormatMonth(getYesterday())}`} align="text-end" />
                    <BoxCompound.Amount amount={`${todayTotal - 30000}`} isFormatted={true} classes="text-4xl font-bold text-end" />
                </BoxCompound.Content>
            </BoxCompound.Box>

            <BoxCompound.Box grid_span="col-span-1">
                <BoxCompound.Content>
                    <BoxCompound.Title title={`Ganancia total de hoy`} align="text-end" />
                    <BoxCompound.Amount amount={`${todayTotal}`} isFormatted={true} classes="text-4xl font-bold text-end" />
                </BoxCompound.Content>
            </BoxCompound.Box>

            <BoxCompound.Box grid_span="col-span-2 ">
                <BoxCompound.Title title='Total en cada tipo de ventas de hoy' align="text-center" />
                <BoxCompound.Container cols="grid-cols-4 gap-10">
                    <BoxCompound.Table data={totalOfKindSales} />
                </BoxCompound.Container>
            </BoxCompound.Box>

            <BoxCompound.Box grid_span="col-span-4">
                <BoxChartProviderContainer />
            </BoxCompound.Box>

            <BoxCompound.Box grid_span="col-span-1">
                <BoxCompound.Content>
                    <BoxCompound.Title title={`Mensualidades adquiridas hoy`} align="text-end" />
                    <BoxCompound.Amount amount={`${valuesData.membership.count}`} isFormatted={false} classes="text-4xl font-bold text-end" />
                </BoxCompound.Content>
            </BoxCompound.Box>

            <BoxCompound.Box grid_span="col-span-1">
                <BoxCompound.Content>
                    <BoxCompound.Title title={`Tiquetera x16 adquiridas hoy`} align="text-end" />
                    <BoxCompound.Amount amount={`${valuesData.tiquetera_16.count}`} isFormatted={false} classes="text-4xl font-bold text-end" />
                </BoxCompound.Content>
            </BoxCompound.Box>

            <BoxCompound.Box grid_span="col-span-1">
                <BoxCompound.Content>
                    <BoxCompound.Title title={`Tiquetera x12 adquiridas hoy`} align="text-end" />
                    <BoxCompound.Amount amount={`${valuesData.tiquetera_12.count}`} isFormatted={false} classes="text-4xl font-bold text-end" />
                </BoxCompound.Content>
            </BoxCompound.Box>
        </BoxCompound.Container>
    )
}
