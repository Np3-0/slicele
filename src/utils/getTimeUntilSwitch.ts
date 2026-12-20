export const getTimeUntilSwitch = () => {
    const now = new Date();
    const nextDay = Date.UTC(
        now.getUTCFullYear(),
        now.getUTCMonth(),
        now.getUTCDate() + 1
    );

    return Math.max(0, nextDay - now.getTime());
}

export const formatTime = (time: number) => {
    const totalSecs = Math.floor(time / 1000);
    const hours = Math.floor(totalSecs / 3600);
    const mins = Math.floor((totalSecs % 3600) / 60);
    const secs = totalSecs % 60;

    const pad = (x: unknown) => String(x).padStart(2, "0");
    return `${pad(hours)}:${pad(mins)}:${pad(secs)}`;
}