"use client"

import { Line } from "react-chartjs-2";
import { faker } from '@faker-js/faker';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    ChartData,
    ChartOptions,
    ScriptableContext,
} from 'chart.js';
import { getTotalDaysOfmonth } from "@/src/utils/dates/date-transform.utils";
import { useButtonContext } from "@/src/contexts/useButtonContext";
import { PeriodEnum } from "@/src/types/common/common.types";

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
);

interface chartDataProps {
    data?: any[]
}

export default function LineChart({ data }: chartDataProps) {
    const { period } = useButtonContext();
    const color = '#0E94FB';
    const options: ChartOptions<'line'> = {
        responsive: true,
        maintainAspectRatio: false,
    };


    const daysOfMonth = getTotalDaysOfmonth(new Date().getFullYear(), new Date().getMonth());

    const labels = period === PeriodEnum.DAYS ? Array.from({ length: daysOfMonth }, (_, i) => `${i + 1}`) :
        ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];

    const datasets: ChartData<'line', number[], string> = {
        labels,
        datasets: [{
            label: `${period === PeriodEnum.DAYS ? 'Días' : 'Meses'}`,
            data: Array.from({ length: labels.length }, () => faker.number.int({ min: 100000, max: 500000 })),
            borderColor: color,
            borderCapStyle: 'round',
            borderJoinStyle: 'round',
            fill: true,
            tension: 0.4,
            pointRadius: 5,
            pointHoverRadius: 8
        }]
    }

    return (
        <div className="w-full shrink flex-1">
            <Line options={options} data={datasets} />
        </div>
    )
}
