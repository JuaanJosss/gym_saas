export function getYesterday(): Date {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1)
    return yesterday;
};

export function getTotalDaysOfmonth(year: number, month: number): number {
    return new Date(year, month + 1, 0).getDate();
}


export function dateTransform(date?: string | null) {
    if (!date) {
        return undefined;
    }

    const newDate = new Date(date)

    return Intl.DateTimeFormat('es-CO', { day: 'numeric', month: 'short', year: 'numeric' }).format(newDate);
}