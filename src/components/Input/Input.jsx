import "./Input.css";

const Input = ({ id, name, type = "text", value, onChange, placeholder = "", className = "", autoFocus, maxLength }) => {
    return (
        <input
            id={id}
            name={name}
            type={type}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className={`input ${className}`}
            autoFocus={autoFocus}
            maxLength={maxLength}
        />
    );
}
export default Input;
