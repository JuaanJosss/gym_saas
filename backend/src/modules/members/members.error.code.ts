import { PrismaErrorCode } from "../../common/exceptions/prisma-codes.error.js";

export enum MemberErrorCode {
    MEMBER_NOT_FOUND = 'Miembro no encontrado',
    DUPLICATE_MEMBER = 'El Miembro ya existe',
    MEMBER_INACTIVE = 'Miembro inactivo'
}

export const prismaToMemberErrorCodes: Record<string, string> = {
    [PrismaErrorCode.RECORD_NOT_FOUND]: MemberErrorCode.MEMBER_NOT_FOUND,
    [PrismaErrorCode.UNIQUE_CONSTRAINT]: MemberErrorCode.DUPLICATE_MEMBER,
}