import { redirect } from "next/navigation";
import { numberLimitDefault } from "@/src/routes/routes";
import { DirectionType, QueryParamsType } from "@/src/types/common/common.types";

type ParameterValues = {
    values: {
        direction: DirectionType,
        page?: string,
        limit?: string,
        cursor: QueryParamsType['cursor']
    }
    route: string
}


export function RouterValidator(params: ParameterValues) {

    const { page, limit } = params.values;
    if (!limit || !page) return redirect(params.route);
    const currentLimit: number = Number.isNaN(Number(limit)) ? numberLimitDefault : Number(limit);
    if (currentLimit !== numberLimitDefault) return redirect(params.route);
}