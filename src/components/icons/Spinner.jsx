const Spinner = ({ color = "currentColor", size = 24, className = "" }) => {
    return (
        <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="3" strokeLinecap="round" strokeDasharray="42 100" />
        </svg>
    );
}
export default Spinner;
