import "./Stat.css";

const Stat = ({ label, value }) => {
    return (
        <div className="stat">
            <span className="stat__label">{label}</span>
            <span className="stat__value">{value}</span>
        </div>
    );
}
export default Stat;
