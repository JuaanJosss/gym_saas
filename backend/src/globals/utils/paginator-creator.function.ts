import { Prisma } from "../../generated/prisma/client.js";
import { DefaultQueriesType, separator } from "../../common/schemas/query.default.js"

export function PaginatorCreator(values: DefaultQueriesType) {
    const { sort, take, direction } = values

    const limit = Math.abs(take);
    const isPrev = direction === 'prev';
    const isNext = direction === 'next';
    const dbSort = isPrev ? (sort === 'asc' ? 'desc' : 'asc') : sort;

    return {
        limit,
        isNext,
        isPrev,
        dbSort
    }
}


export function OrderByCreator<T>(orderby: string, sort: Prisma.SortOrder): T[] {
    const orderBy = orderby !== 'id' ? [{ [orderby]: sort }, { id: sort }] : [{ id: sort }]

    return orderBy as T[];
}


export function OperatorCreator(isNext: boolean, sort: Prisma.SortOrder) {
    let operator: 'gt' | 'lt'

    if (isNext) {
        operator = sort === 'asc' ? 'gt' : 'lt';
    } else {
        operator = sort === 'asc' ? 'lt' : 'gt';
    }

    return operator
}


export function CursorFilter<T>(
    numberFields: string[],
    cursor: DefaultQueriesType['cursor'],
    orderby: string,
    operator: 'gt' | 'lt') {
    let cursorFilter: any;

    if (!cursor) {
        return {}
    }

    const parsedValue = numberFields.includes(orderby) ? Number(cursor.value) : cursor.value
    cursorFilter = {
        OR: [
            { [orderby]: { [operator]: parsedValue } },
            {
                AND: [
                    { [orderby]: parsedValue },
                    { id: { [operator]: cursor.id } }
                ]
            }
        ]
    }

    return cursorFilter as T
}


function HasMore<T>(data: T[], limit: number) {
    const hasMore = data.length > limit

    if (!hasMore) {
        return {
            data,
            hasMore
        }
    }

    return {
        data: data.slice(0, limit),
        hasMore
    }
}


function CreateFisrtNLastData(data: any[]) {
    const firstRecord = data[0];
    const lastRecord = data[data.length - 1];

    return {
        firstRecord,
        lastRecord
    };
}


export function CreateCursors<T>(
    dataArray: T[],
    limit: number,
    isNext: boolean,
    isPrev: boolean,
    cursor: DefaultQueriesType['cursor'],
    orderby: string
) {
    let { data, hasMore } = HasMore<T>(dataArray, limit);

    if (isPrev) {
        data = data.reverse()
    }

    const { firstRecord, lastRecord } = CreateFisrtNLastData(data)

    const nextCursor: string | null = (isNext ? hasMore : true) &&
        lastRecord ? BuildCursor<T>(lastRecord, orderby, lastRecord.id) : null


    const prevCursor: string | null = (isPrev ? hasMore : !!cursor) &&
        data.length ? BuildCursor<T>(firstRecord, orderby, firstRecord.id) : null

    return {
        data,
        nextCursor,
        prevCursor
    }
}



export function BuildCursor<T>(item: T | undefined, orderby: string, id: number) {
    if (!item) return null;

    return `${item[orderby] + separator + id}`;
}