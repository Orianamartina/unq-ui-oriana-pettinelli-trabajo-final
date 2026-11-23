import { useState } from "react";
import { GameContext } from "./gameContext";

const GameProvider = ({ children }) => {
    const [result, setResult] = useState(null);

    return (
        <GameContext.Provider value={{ result, setResult }}>
            {children}
        </GameContext.Provider>
    );
}
export default GameProvider;
