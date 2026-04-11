import { HttpStatus } from "@nestjs/common";
import { PrismaErrorCode } from "./prisma-codes.error.js";
import { ErrorExceptionToReturn } from "../types/error-map.type.js";

export function mapPrismaError(code: string): ErrorExceptionToReturn {
    let status: HttpStatus = HttpStatus.INTERNAL_SERVER_ERROR;
    const message: string = 'Error interno'

    switch (code) {
        case PrismaErrorCode.UNIQUE_CONSTRAINT:
            return {
                message: 'El Registro ya existe',
                status: HttpStatus.CONFLICT
            }
        case PrismaErrorCode.RECORD_NOT_FOUND:
            return {
                message: 'Registro no enocntrado',
                status: HttpStatus.NOT_FOUND
            }
        case PrismaErrorCode.FOREIGN_KEY_CONSTRAINT:
            return {
                message: 'Relación inválida',
                status: HttpStatus.BAD_REQUEST
            }
        default:
            return {
                message,
                status
            }
    }
} 