import { numberLimitDefault, numberPageDefault } from "@/src/routes/routes";

export const defaultParams = new URLSearchParams({
    limit: numberLimitDefault.toString(),
    page: numberPageDefault.toString()
}).toString()