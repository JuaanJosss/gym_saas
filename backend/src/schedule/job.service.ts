import { Injectable } from "@nestjs/common";
import { Cron } from "@nestjs/schedule";
import { Status } from "../generated/prisma/enums.js";
import { PrismaService } from "../modules/prisma_fold/prisma.service.js";


@Injectable()
export class MembershipDateCheckCronService {
    constructor(private readonly prismaS: PrismaService) { }

    @Cron('0 0 * * *', { timeZone: 'America/Bogota' })
    async expireMembership() {
        const now = new Date();
        console.log('paso?');

        await this.prismaS.memberships_Members.updateMany({
            where: {
                status: { equals: Status.Activa }
            },
            data: { status: Status.Expirada }
        });
    }
}