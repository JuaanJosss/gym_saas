export function getYesterday(): Date {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1)
    return yesterday;
};

export function getTotalDaysOfmonth(year: number, month: number): number {
    return new Date(year, month + 1, 0).getDate();
}