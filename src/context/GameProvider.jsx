import { useState } from "react";
import { GameContext } from "./gameContext";

const GameProvider = ({ children }) => {
    const [result, setResult] = useState(null);
    const [savedScoreId, setSavedScoreId] = useState(null);

    return (
        <GameContext.Provider value={{ result, setResult, savedScoreId, setSavedScoreId }}>
            {children}
        </GameContext.Provider>
    );
}
export default GameProvider;
