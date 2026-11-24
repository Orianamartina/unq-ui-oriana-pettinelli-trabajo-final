import { useState } from "react";
import { useCounter } from "./useCounter";
import wordService from "../services/wordService";

const TURN_SECONDS = 15;
const ACCENTS = { á: "a", é: "e", í: "i", ó: "o", ú: "u", ü: "u" };

const ERRORS = {
    notExists: "La palabra no existe.",
    alreadyUsed: "La palabra ya fue utilizada.",
    brokenChain: "La palabra no respeta la regla de encadenamiento.",
    requestFailed: "No se pudo validar la palabra. Intentá de nuevo.",
};

const removeAccent = (letter) => ACCENTS[letter] ?? letter;

const getFirstLetter = (word) => removeAccent(word[0]);

const getLastLetter = (word) => removeAccent(word[word.length - 1]);

export function useGame(isRunning) {
    const [words, setWords] = useState([]);
    const [error, setError] = useState(null);
    const [validating, setValidating] = useState(false);
    const timer = useCounter(TURN_SECONDS, isRunning);

    const score = words.reduce((total, word) => total + word.length, 0);

    const submitWord = async (input) => {
        const word = input.trim().toLowerCase();
        const lastWord = words[words.length - 1];

        if (!word || validating) {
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
        setValidating(true);
        try {
            const exists = await wordService.validate(word);
            if (!exists) {
                setError(ERRORS.notExists);
                return false;
            }
            setWords([...words, word]);
            timer.reset();
            return true;
        } catch {
            setError(ERRORS.requestFailed);
            return false;
        } finally {
            setValidating(false);
        }
    };

    const clearError = () => setError(null);

    return {
        words,
        score,
        error,
        validating,
        timeLeft: timer.count,
        isGameOver: timer.isFinished && !validating,
        submitWord,
        clearError,
    };
}
