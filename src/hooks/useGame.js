import { useState } from "react";

const ACCENTS = { á: "a", é: "e", í: "i", ó: "o", ú: "u", ü: "u" };

const ERRORS = {
    notExists: "La palabra no existe.",
    alreadyUsed: "La palabra ya fue utilizada.",
    brokenChain: "La palabra no respeta la regla de encadenamiento.",
};

const removeAccent = (letter) => ACCENTS[letter] ?? letter;

const getFirstLetter = (word) => removeAccent(word[0]);

const getLastLetter = (word) => removeAccent(word[word.length - 1]);

export function useGame() {
    const [words, setWords] = useState([]);
    const [error, setError] = useState(null);

    const score = words.reduce((total, word) => total + word.length, 0);

    const submitWord = (input) => {
        const word = input.trim().toLowerCase();
        const lastWord = words[words.length - 1];

        if (!word) {
            return false;
        }

        if (words.includes(word)) {
            setError(ERRORS.alreadyUsed);
            return false;
        }

        if (lastWord && getFirstLetter(word) !== getLastLetter(lastWord)) {
            setError(ERRORS.brokenChain);
            return false;
        }

        setError(null);
        setWords([...words, word]);
        return true;
    };

    const clearError = () => setError(null);

    return { words, score, error, submitWord, clearError };
}
