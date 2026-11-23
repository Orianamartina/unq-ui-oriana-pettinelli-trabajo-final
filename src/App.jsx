import { BrowserRouter, Route, Routes } from "react-router";
import Home from "./pages/Home";
import Play from "./pages/Play";

const App = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/play" element={<Play />} />
            </Routes>
        </BrowserRouter>
    );
}
export default App;
