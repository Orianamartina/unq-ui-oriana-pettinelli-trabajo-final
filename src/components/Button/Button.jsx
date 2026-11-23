import "./Button.css";

const Button = ({ children, type = "button", onClick, className = "", disabled, hasError = false }) => {
    return (
        <button type={type} onClick={onClick} className={`button ${hasError ? "button--error" : ""} ${className}`} disabled={disabled}>
            {children}
        </button>
    );
}
export default Button;
