import { useNavigate } from "react-router";
import "../styles/home.css";
import Title from "../components/Title/Title";
import Button from "../components/Button/Button";

const Home = () => {
    const navigate = useNavigate();

    return (
        <section className="home">
            <Title>Palabras Encadenadas</Title>
            <Button onClick={() => navigate("/play")}>Jugar</Button>
        </section>
    );
}
export default Home;
