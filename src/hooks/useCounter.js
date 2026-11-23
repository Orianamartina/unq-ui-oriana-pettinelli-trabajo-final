import { useEffect, useState } from "react";

export function useCounter(initialValue, isRunning = true) {
    const [count, setCount] = useState(initialValue);

    useEffect(() => {
        if (!isRunning || count === 0) {
            return;
        }

        const timeout = setTimeout(() => setCount(count - 1), 1000);
        return () => clearTimeout(timeout);
    }, [count, isRunning]);

    const reset = () => setCount(initialValue);

    return { count, isFinished: count === 0, reset };
}
