export const pageDefault = 'page=1'
export const limitDefault = 'limit=12'

export const numberLimitDefault = 12
export const numberPageDefault = 1

export const routeVars = {
    cursor: 'cursor',
    direction: 'direction',
    page: 'page',
    orderby: 'orderby',
    sort: 'sort'
}

const principalRoutes = {
    Home: '/',
    Memberships: '/memberships',
    Sales: '/sales',
    Members: '/members'
}


export const routes = {
    HOME: {
        text: 'dashboard',
        link: principalRoutes.Home
    },
    MEMBERSHIPS: {
        text: 'membresías',
        link: principalRoutes.Memberships
    },
    SALES: {
        text: 'ventas',
        link: principalRoutes.Sales
    },
    MEMBERS: {
        text: 'miembros',
        link: principalRoutes.Members,
    },
}



