export function dateTransform(date: Date | null) {

    if (!date) {
        return undefined;
    }

    return Intl.DateTimeFormat('es-CO', { day: 'numeric', month: 'short', year: 'numeric' }).format(date);
}