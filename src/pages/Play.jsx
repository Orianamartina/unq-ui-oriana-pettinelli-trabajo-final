import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import "../styles/play.css";
import Input from "../components/Input/Input";
import Button from "../components/Button/Button";
import Countdown from "../components/Countdown/Countdown";
import Stat from "../components/Stat/Stat";
import WordChain from "../components/WordChain/WordChain";
import { useCounter } from "../hooks/useCounter";
import { useGame } from "../hooks/useGame";
import { useGameContext } from "../hooks/useGameContext";

const Play = () => {
    const countdown = useCounter(3);
    const { words, score, error, validating, timeLeft, isGameOver, submitWord, clearError } = useGame(countdown.isFinished);
    const [word, setWord] = useState("");
    const navigate = useNavigate();
    const { setResult } = useGameContext();

    useEffect(() => {
        if (isGameOver) {
            setResult({ score, wordsCount: words.length });
            navigate("/end", { replace: true });
        }
    }, [isGameOver, navigate, setResult, score, words.length]);

    const handleChange = (event) => {
        setWord(event.target.value);
        clearError();
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        if (await submitWord(word)) {
            setWord("");
        }
    };

    if (!countdown.isFinished) {
        return (
            <section className="play">
                <Countdown count={countdown.count} />
            </section>
        );
    }

    return (
        <section className="play">
            <div className="play__timer">
                <Countdown count={timeLeft} size="small" />
            </div>
            <div className="play__words">
                <Stat label="Palabras" value={words.length} />
            </div>
            <div className="play__score">
                <Stat label="Puntos" value={score} />
            </div>
            <WordChain words={words} />
            <form className="play__form" onSubmit={handleSubmit}>
                <Input
                    id="word"
                    name="word"
                    value={word}
                    onChange={handleChange}
                    placeholder="Escribí una palabra"
                    className="play__input"
                    maxLength={20}
                    autoFocus
                />
                <Button type="submit" hasError={error !== null} loading={validating}>Enviar</Button>
            </form>
            <div className="play__message">
                {error && <p className="play__error">{error}</p>}
            </div>
        </section>
    );
}
export default Play;
