import React, { useState, useEffect, useCallback } from 'react'
const TimeoutCountdown = ({ initialMinutes = 3, textBeforeCountdownClock, textAfterCountdownClock, onExpire }) => {
    const [seconds, setSeconds] = useState(initialMinutes * 60);

    const formatTime = useCallback((totalSeconds) => {
        const minutes = Math.floor(totalSeconds / 60);
        const remainingSeconds = totalSeconds % 60;
        return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
    }, []);

    useEffect(() => {
        if (seconds <= 0) {
            onExpire();
            return;
        }

        const timer = setInterval(() => {
            setSeconds((prevSeconds) => prevSeconds - 1);
        }, 1000);

        return () => clearInterval(timer);
    }, [seconds, onExpire]);

    return (
        <div className="flex justify-center text-lg">
            <span className='me-3'>{textBeforeCountdownClock}</span> <span className=" font-bold text-[#096bb0]">{formatTime(seconds)}</span> <span className='ms-3'>{textAfterCountdownClock}</span>
        </div>
    );
};

export default TimeoutCountdown;