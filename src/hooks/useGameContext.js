import { useContext } from "react";
import { GameContext } from "../context/gameContext";

export function useGameContext() {
    const context = useContext(GameContext);

    return context;
}
