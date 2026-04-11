import { PrismaService } from "../src/modules/prisma_fold/prisma.service.js";
import { seedMembers } from "./seeds/members.seed.js";
import { seedMembership } from "./seeds/membership.seed.js";

const prisma = new PrismaService()

async function main() {
    console.log('seeding database...');

    await seedMembers(prisma);
    await seedMembership(prisma);

    console.log('seed Completed');
}

main().catch(e => {
    console.error('e?', e)
    process.exit();
}).finally(async () => {
    await prisma.$disconnect()
})