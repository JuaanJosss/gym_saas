export type defaultPromise<T> = {
    data: T[]
    nextCursor: string | null,
    prevCursor?: string | null
}