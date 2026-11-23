import "../styles/home.css";
import Title from "../components/Title/Title";
import Button from "../components/Button/Button";

const Home = ({ onPlay }) => {
    return (
        <section className="home">
            <Title>Palabras Encadenadas</Title>
            <Button onClick={onPlay}>Jugar</Button>
        </section>
    );
}
export default Home;
