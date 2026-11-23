import { BrowserRouter, Route, Routes } from "react-router";
import GameProvider from "./context/GameProvider";
import Home from "./pages/Home";
import Play from "./pages/Play";
import End from "./pages/End";
import Leaderboard from "./pages/Leaderboard";

const App = () => {
    return (
        <GameProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/play" element={<Play />} />
                    <Route path="/end" element={<End />} />
                    <Route path="/leaderboard" element={<Leaderboard />} />
                </Routes>
            </BrowserRouter>
        </GameProvider>
    );
}
export default App;
