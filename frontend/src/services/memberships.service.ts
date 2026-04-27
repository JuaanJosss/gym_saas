import { MembershipCreateType, MembershipsResponseSchema, MembershipsResponseType, MembershipType, membershipTypeSchema } from './../types/Memberships/memberships.type';
import { api } from "../lib/axios_connections"
import { QueryParamsType } from '../types/common/common.types';
import { AlertTexts } from '../data/AlertContent';
import { MemberResponseType } from '../types/members/members.type';
import { AxiosError, isAxiosError } from 'axios';
import { ApiErrorDataType } from '../types/APi/api.types';
import z from 'zod';

const baseUrl = 'members-memberships'

export async function createMembership(body: MembershipCreateType) {
    try {
        const { status } = await api.post<MemberResponseType>(baseUrl, body)
        return { status, message: AlertTexts.membershipHasCreated }

    } catch (error) {

        if (isAxiosError(error)) {
            const axiosError = error as AxiosError<ApiErrorDataType>
            throw {
                data: axiosError.response?.data || 'Ocurrió un error inesperado',
                status: axiosError.response?.status || 500,
                message: axiosError.message
            }
        }
        throw {
            data: null,
            status: 500,
            message: 'Error desconocido'
        }
    }

}


export async function getMerbershipsTypes() {
    const url = 'membership'
    try {
        const response = await api.get<MembershipType[]>(url);

        const isValid = z.array(membershipTypeSchema).safeParse(response.data)

        if (!isValid.success) {
            throw new Error(`Not is the same data ${isValid.error}`)
        }

        return isValid.data
    } catch (error) {
        return null
    }
}


export async function getMerberships(params: QueryParamsType) {
    try {
        const response = await api.get<MembershipsResponseType>(baseUrl, { params });
        const isValid = MembershipsResponseSchema.safeParse(response.data)
        if (!isValid.success) {
            // console.log(isValid.error);

            throw new Error('Not is the same data')
        }

        return isValid.data

    } catch (error) {
        console.log(error);

    }
}