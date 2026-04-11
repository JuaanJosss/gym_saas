import { MembershipType } from "../../src/generated/prisma/enums.js";
import { PrismaService } from "../../src/modules/prisma_fold/prisma.service.js";

export async function seedMembership(prisma: PrismaService) {

    await prisma.membership.createMany({
        data: [
            {
                membership_type: MembershipType.Mensualidad,
                duration_days: 30,
                total_days: null,
                price: 80000
            },
            {
                membership_type: MembershipType.Tiquetera_16,
                duration_days: null,
                total_days: 16,
                price: 70000
            },
            {
                membership_type: MembershipType.Tiquetera_12,
                duration_days: null,
                total_days: 12,
                price: 64000
            }

        ]
    })
}