export const getTimeUntilMidnight = () => {
    const now = new Date();
    const nextDay = new Date(now);
    nextDay.setHours(24, 0, 0, 0);

    return Math.max(0, nextDay.getTime() - now.getTime());
}

export const formatTime = (time: number) => {
    const totalSecs = Math.floor(time / 1000);
    const hours = Math.floor(totalSecs / 3600);
    const mins = Math.floor((totalSecs % 3600) / 60);
    const secs = totalSecs % 60;

    const pad = (x: unknown) => String(x).padStart(2, "0");
    return `${pad(hours)}:${pad(mins)}:${pad(secs)}`;
}