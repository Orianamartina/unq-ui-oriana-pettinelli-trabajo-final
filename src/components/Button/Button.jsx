import "./Button.css";
import Spinner from "../icons/Spinner";

const Button = ({ children, type = "button", onClick, className = "", disabled, hasError = false, loading = false }) => {
    return (
        <button
            type={type}
            onClick={onClick}
            className={`button ${hasError ? "button--error" : ""} ${loading ? "button--loading" : ""} ${className}`}
            disabled={disabled || loading}
        >
            <span className="button__label">{children}</span>
            {loading && <Spinner className="button__spinner" />}
        </button>
    );
}
export default Button;
