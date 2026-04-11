import { PrismaService } from "../../src/modules/prisma_fold/prisma.service.js";

export async function seedMembers(prisma: PrismaService) {

    await prisma.members.createMany({
        data: [{
            document: '1018421234',
            firstname: 'Juan Jose',
            lastname: 'Gil'
        }, {
            document: '1018421235',
            firstname: 'marlyn stefany',
            lastname: 'orellana'
        }, {
            document: '1018421236',
            firstname: 'carlos andres',
            lastname: 'cantor'
        }, {
            document: '1018421237',
            firstname: 'juan manuel',
            lastname: 'cardona'
        }, {
            document: '1018421239',
            firstname: 'donh doe',
            lastname: 'doeda'
        },
        {
            document: '1018421238',
            firstname: 'julian',
            lastname: 'arturo'
        },
        {
            document: '1028421231',
            firstname: 'daniel',
            lastname: 'smith'
        },
        {
            document: '1028421232',
            firstname: 'valeria',
            lastname: 'doida'
        },
        {
            document: '1028421233',
            firstname: 'vivian daniels',
            lastname: 'estrada'
        },]
    })
}