import { ArgumentsHost, Catch, ExceptionFilter } from "@nestjs/common";
import { Prisma } from "../../generated/prisma/client.js";
import { mapPrismaError } from "./prisma-error.helper.js";

@Catch(Prisma.PrismaClientKnownRequestError)
export class PrismaExceptionFilter implements ExceptionFilter {

    catch(
        exception: Prisma.PrismaClientKnownRequestError,
        host: ArgumentsHost) {

        const context = host.switchToHttp();
        const response = context.getResponse();
        const request = context.getRequest();
        const prismaCode = exception.code;

        const { status, message } = mapPrismaError(prismaCode)

        response.status(status).json({
            statusCode: status,
            message: message,
            prismacode: exception.code
        })
    }
}