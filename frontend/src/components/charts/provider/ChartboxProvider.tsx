"use client"

import { CalendarDateRangeIcon } from "@heroicons/react/24/outline";
import { useState } from "react";
import { ButtonContext, useButtonContext } from "@/src/contexts/useButtonContext";


import { PeriodEnum, periodType } from "@/src/types/common/common.types";
import { BoxCompound } from "../../common/BoxCompound";
import LineChart from "../LineChart";

export function BoxChartProvider({ children }: { children: React.ReactNode }) {
    const [period, setPeriod] = useState<periodType>(PeriodEnum.MONTHS);
    const togglePeriod = () => {
        setPeriod(prev => prev === PeriodEnum.DAYS ? PeriodEnum.MONTHS : PeriodEnum.DAYS);
    }

    return (
        <ButtonContext.Provider value={{ period, togglePeriod }}>
            {children}
        </ButtonContext.Provider>
    )
}

export function TitleBox() {
    const { period } = useButtonContext();
    return <BoxCompound.Title title={`Ventas ${period === PeriodEnum.DAYS ? "Por días" : "Por meses"}`} />
}

export function ButtonToggle() {
    const { togglePeriod, period } = useButtonContext();
    return <button onClick={togglePeriod} className="flex border gap-1 border-white/70 p-1.5 rounded-lg hover:cursor-pointer ">
        {period === PeriodEnum.DAYS ? 'Por días' : 'Por meses'} <CalendarDateRangeIcon className="size-5" />
    </button>
}

export default function BoxChartProviderContainer() {
    return (
        <BoxChartProvider>
            <div className="flex flex-col h-full">
                <div className="flex justify-between">
                    <TitleBox />
                    <ButtonToggle />
                </div>
                <LineChart />
            </div>
        </BoxChartProvider>
    )
};






