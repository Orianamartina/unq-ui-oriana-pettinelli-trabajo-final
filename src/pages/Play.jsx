import { useState } from "react";
import "../styles/play.css";
import Input from "../components/Input/Input";
import Button from "../components/Button/Button";
import Countdown from "../components/Countdown/Countdown";
import Score from "../components/Score/Score";
import WordChain from "../components/WordChain/WordChain";
import { useCounter } from "../hooks/useCounter";
import { useGame } from "../hooks/useGame";

const Play = () => {
    const countdown = useCounter(3);
    const timer = useCounter(15, countdown.isFinished);
    const { words, score, error, submitWord, clearError } = useGame();
    const [word, setWord] = useState("");

    const handleChange = (event) => {
        setWord(event.target.value);
        clearError();
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        if (submitWord(word)) {
            setWord("");
            timer.reset();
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
                <Countdown count={timer.count} size="small" />
            </div>
            <div className="play__score">
                <Score score={score} />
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
                    autoFocus
                />
                <Button type="submit" hasError={error !== null}>Enviar</Button>
            </form>
            <div className="play__message">
                {error && <p className="play__error">{error}</p>}
            </div>
        </section>
    );
}
export default Play;
