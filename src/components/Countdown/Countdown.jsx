import "./Countdown.css";

const Countdown = ({ count }) => {
    return (
        <p key={count} className="countdown">
            {count}
        </p>
    );
}
export default Countdown;
