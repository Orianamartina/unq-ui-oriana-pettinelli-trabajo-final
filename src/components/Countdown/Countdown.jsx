import "./Countdown.css";

const Countdown = ({ count, size = "large" }) => {
    return (
        <p key={count} className={`countdown countdown--${size}`}>
            {count}
        </p>
    );
}
export default Countdown;
