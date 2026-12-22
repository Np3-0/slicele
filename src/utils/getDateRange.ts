export const getDateRange = (start: string, end: string): string[] => {
    const dates: string[] = [];
    const d = new Date(end);
    const first = new Date(start);

    while( d >= first) {
        dates.push(d.toISOString().slice(0, 10));
        d.setUTCDate(d.getUTCDate() - 1);
    }

    return dates;
}