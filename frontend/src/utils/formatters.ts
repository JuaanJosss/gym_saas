export function dateFormatComplete(date: Date) {
    return Intl.DateTimeFormat('es-CO', { month: "long", day: '2-digit', year: 'numeric' }).format(date)
}

export function dateFormatMonth(date: Date) {
    const month = Intl.DateTimeFormat('es-CO', { month: "long" }).format(date)
    return month.charAt(0).toUpperCase() + month.slice(1)
}


export function currencyFormat(value: number) {
    return Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(value)
}