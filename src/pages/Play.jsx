import { useState } from "react";
import "../styles/play.css";
import Input from "../components/Input/Input";
import Button from "../components/Button/Button";
import Countdown from "../components/Countdown/Countdown";
import { useCounter } from "../hooks/useCounter";

const Play = () => {
    const countdown = useCounter(3);
    const timer = useCounter(15, countdown.isFinished);
    const [word, setWord] = useState("");

    const handleSubmit = (event) => {
        event.preventDefault();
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
            <form className="play__form" onSubmit={handleSubmit}>
                <Input
                    id="word"
                    name="word"
                    value={word}
                    onChange={(e) => setWord(e.target.value)}
                    placeholder="Escribí una palabra"
                    className="play__input"
                    autoFocus
                />
                <Button type="submit">Enviar</Button>
            </form>
        </section>
    );
}
export default Play;
