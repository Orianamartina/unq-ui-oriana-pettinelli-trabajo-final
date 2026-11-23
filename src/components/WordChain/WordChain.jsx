import { useEffect, useRef } from "react";
import "./WordChain.css";

const WordChain = ({ words }) => {
    const listRef = useRef(null);

    useEffect(() => {
        listRef.current.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
    }, [words]);

    return (
        <ul ref={listRef} className="word-chain">
            {words.map((word, index) => (
                <li
                    key={word}
                    className={`word-chain__word ${index === words.length - 1 ? "word-chain__word--last" : ""}`}
                >
                    {word}
                </li>
            ))}
        </ul>
    );
}
export default WordChain;
