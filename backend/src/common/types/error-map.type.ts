import { HttpStatus } from "@nestjs/common"

export type ErrorExceptionToReturn = {
    status: HttpStatus,
    message: string,
}