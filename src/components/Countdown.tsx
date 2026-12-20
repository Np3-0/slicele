import { useState, useEffect } from "react";
import { getTimeUntilSwitch, formatTime } from "../utils/getTimeUntilSwitch";

export default function Countdown() {
    // updating time
    const [msLeft, setMsLeft] = useState(getTimeUntilSwitch);
    useEffect(() => {
        const interval = setInterval(() => {
            setMsLeft(getTimeUntilSwitch());
        }, 1000);

        return () => clearInterval(interval);
        }, []);

    return (
        <p className="text-silver text-center text-2xl">Time left: <span className="text-paprika">{formatTime(msLeft)}</span></p>
    );
}