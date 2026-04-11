import { faker } from "@faker-js/faker";

const numberRAN = (min: number, max: number) => {
    return faker.number.int({ min, max })
}

const merchPrice = numberRAN(60000, 130000)

const membership = numberRAN(1, 15);
const tiquetera_16 = numberRAN(1, 15);
const tiquetera_12 = numberRAN(1, 15);
const merch = numberRAN(1, 15);
const suchcandies = numberRAN(1, 50)


const dataTagsChart = ['Insumos', 'Tiqueteras', 'Mensualidades', 'Ropa'];


export const valuesData = {
    membership: {
        count: membership,
        total: membership * 80000
    },
    tiquetera_16: {
        count: tiquetera_16,
        total: tiquetera_16 * 72000

    },
    tiquetera_12: {
        count: tiquetera_12,
        total: tiquetera_12 * 66000
    },
    merch: {
        count: merch,
        total: merch * merchPrice
    }
}

export const totalOfKindSales = [
    {
        title: dataTagsChart[2],
        amount: valuesData.membership.total
    },
    {
        title: dataTagsChart[3],
        amount: valuesData.merch.total
    },
    {
        title: dataTagsChart[1],
        amount: valuesData.tiquetera_12.total + valuesData.tiquetera_16.total
    },
    {
        title: dataTagsChart[0],
        amount: suchcandies * faker.number.int({ min: 5000, max: 100000 })
    }
];

export const todayTotal = [valuesData.merch.total, valuesData.tiquetera_12.total, valuesData.membership.total, valuesData.tiquetera_16.total, totalOfKindSales[3].amount].reduce((res, acc) => res + acc, 0)

// export const dataTable = Array.from({ length: dataTags.length }, (_, i) => ({
//     title: dataTags[i],
//     amount: faker.number.int({ min: 1, max: 20 }),
// }))