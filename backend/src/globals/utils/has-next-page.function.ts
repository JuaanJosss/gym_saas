import { defaultPromise } from "../../common/types/promise.type.js"

export function hasNextPage<T>(
    data: T[],
    take: number,
    getCursor: (item: T) => string): defaultPromise<T> {

    const hasNewPage = data.length > take
    const nextCursor: string | null = hasNewPage ? getCursor(data[data.length - 1]) : null

    if (hasNewPage) {
        data.pop()
    }

    return {
        data,
        nextCursor
    }
}