import "./Score.css";

const Score = ({ score }) => {
    return (
        <div className="score">
            <span className="score__label">Puntos</span>
            <span className="score__value">{score}</span>
        </div>
    );
}
export default Score;
