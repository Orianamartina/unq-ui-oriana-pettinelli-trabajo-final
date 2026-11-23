import { useState } from "react";
import { Navigate, useNavigate } from "react-router";
import "../styles/end.css";
import Title from "../components/Title/Title";
import Button from "../components/Button/Button";
import Input from "../components/Input/Input";
import { useGameContext } from "../hooks/useGameContext";
import leaderboardService from "../services/leaderboardService";

const End = () => {
    const navigate = useNavigate();
    const { result, setSavedScoreId } = useGameContext();
    const [name, setName] = useState("");

    if (!result) {
        return <Navigate to="/" replace />;
    }

    const isHighScore = leaderboardService.isHighScore(result.score);

    const handleSubmit = (event) => {
        event.preventDefault();
        setSavedScoreId(leaderboardService.save(name.trim(), result.score));
        navigate("/leaderboard", { replace: true });
    };

    return (
        <section className="end">
            <Title>Juego terminado</Title>
            <div className="end__stats">
                <p className="end__stat">
                    <span className="end__label">Puntaje total</span>
                    <span className="end__value">{result.score}</span>
                </p>
                <p className="end__stat">
                    <span className="end__label">Palabras encadenadas</span>
                    <span className="end__value">{result.wordsCount}</span>
                </p>
            </div>
            {isHighScore && (
                <form className="end__form" onSubmit={handleSubmit}>
                    <p className="end__record">¡Nuevo récord! Ingresá tu nombre</p>
                    <div className="end__fields">
                        <Input
                            id="name"
                            name="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Tu nombre"
                            className="end__input"
                            autoFocus
                        />
                        <Button type="submit" disabled={!name.trim()}>Guardar</Button>
                    </div>
                </form>
            )}
            <div className="end__buttons">
                <Button onClick={() => navigate("/play")}>Volver a jugar</Button>
                <Button onClick={() => navigate("/leaderboard")}>Leaderboard</Button>
            </div>
        </section>
    );
}
export default End;
