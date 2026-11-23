import { Navigate, useNavigate } from "react-router";
import "../styles/end.css";
import Title from "../components/Title/Title";
import Button from "../components/Button/Button";
import { useGameContext } from "../hooks/useGameContext";

const End = () => {
    const navigate = useNavigate();
    const { result } = useGameContext();

    if (!result) {
        return <Navigate to="/" replace />;
    }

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
            <Button onClick={() => navigate("/play")}>Volver a jugar</Button>
        </section>
    );
}
export default End;
