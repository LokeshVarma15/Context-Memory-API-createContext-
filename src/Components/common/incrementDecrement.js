import { useState } from "react";

export function useAppCounter(initialValue = 0) {
    const [counter, setCounter] = useState(initialValue);

    const increment = () => {
        console.log("Incrementing");
        setCounter(counter + 1);
    }
    const decrement = () => {setCounter(counter - 1)};

    return {counter, increment, decrement};
}
