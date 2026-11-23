import { useNavigate } from "react-router";
import "../styles/leaderboard.css";
import Title from "../components/Title/Title";
import Button from "../components/Button/Button";
import leaderboardService from "../services/leaderboardService";
import { useGameContext } from "../hooks/useGameContext";

const Leaderboard = () => {
    const navigate = useNavigate();
    const { savedScoreId } = useGameContext();
    const scores = leaderboardService.getAll();

    return (
        <section className="leaderboard">
            <Title>LeaderBoard</Title>
            {scores.length === 0 ? (
                <p className="leaderboard__empty">Todavía no hay puntajes guardados.</p>
            ) : (
                <ol className="leaderboard__list">
                    {scores.map((entry, index) => (
                        <li
                            key={index}
                            className={`leaderboard__item ${entry.id === savedScoreId ? "leaderboard__item--saved" : ""}`}
                        >
                            <span className="leaderboard__position">{index + 1}</span>
                            <span className="leaderboard__name">{entry.name}</span>
                            <span className="leaderboard__score">{entry.score}</span>
                        </li>
                    ))}
                </ol>
            )}
            <div className="leaderboard__buttons">
                <Button onClick={() => navigate("/play")}>Jugar</Button>
                <Button onClick={() => navigate("/")}>Inicio</Button>
            </div>
        </section>
    );
}
export default Leaderboard;
