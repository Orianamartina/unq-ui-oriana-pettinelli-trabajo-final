import { useState } from "react";

export function useGame() {
    const [words, setWords] = useState([]);

    const submitWord = (word) => {
        setWords([...words, word]);
    };

    return { words, submitWord };
}
