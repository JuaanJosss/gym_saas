import { MembershipsResponseSchema, MembershipsResponseType } from './../types/Memberships/memberships.type';
import { api } from "../lib/axios_connections"

const baseUrl = 'members-memberships'

const routesToService = {
    find_ones: 'find-one'
}

export async function getAllMerberships(page: string, limit: string, query?: string) {
    try {

        const response = await api.get<MembershipsResponseType>(baseUrl, {
            params: {
                page,
                take: limit,
                query: query || undefined
            }
        })

        const isValid = MembershipsResponseSchema.safeParse(response.data)
        if (!isValid.success) { throw new Error('Not is the same data') }

        return isValid.data

    } catch (error) {
        console.log(error);

    }
}