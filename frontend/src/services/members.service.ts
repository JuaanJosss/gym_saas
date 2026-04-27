import { AxiosError, isAxiosError } from "axios";
import { api } from "../lib/axios_connections"
import { QueryParamsType } from "../types/common/common.types";
import { MemberAddType, MemberResponseSchema, MemberResponseType, MembersSchema, MemberType } from '../types/members/members.type';
import { AlertTexts } from "../data/AlertContent";
import { ApiErrorDataType } from "../types/APi/api.types";

const baseUrl = 'members'


export async function createMember(body: MemberAddType) {
    try {
        const { status } = await api.post<MemberResponseType>(baseUrl, body)
        return { status, message: AlertTexts.memberHasCreated }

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

export async function getAllMembers(params: QueryParamsType) {
    try {
        const response = await api.get<MemberResponseType>(baseUrl, { params });
        const isValid = MemberResponseSchema.safeParse(response.data);
        if (!isValid.success) { throw new Error(`Not is the same data ${isValid.error}`) }


        return {
            data: isValid.data,
            status: 200,
            message: null
        }
    } catch (error) {
        if (isAxiosError(error)) {
            const axiosError = error as AxiosError<ApiErrorDataType>

            throw {
                data: 'Error con base de datos',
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

export async function getOneMember(document: MemberType['document']) {
    const route = `${baseUrl}/${document}`
    try {
        const response = await api.get<MemberType>(route)

        const isValid = MembersSchema.safeParse(response.data)

        if (!isValid.success) { throw new Error('Not is the same data') }

        return isValid.data

    } catch (error) {
        console.log(error);
    }
}


export async function updateMember(body: MemberType) {
    const route = `${baseUrl}/${body.id}`
    try {
        const response = await api.patch(route, body)
        return response.status;
    } catch (error) {

    }

}


export async function deleteMember(id: MemberType['id']): Promise<number> {
    const route = `${baseUrl}/${id}`
    try {
        const response = await api.delete(route)
        return response.status;
    } catch (error) {
        throw new Error(`${400}`)
    }

}