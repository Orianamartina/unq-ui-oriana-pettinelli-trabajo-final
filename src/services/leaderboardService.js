const LEADERBOARD_KEY = "leaderboard";
const MAX_SCORES = 10;

const getAll = () => {
    const leaderboard = localStorage.getItem(LEADERBOARD_KEY);
    return leaderboard ? JSON.parse(leaderboard) : [];
};

const isHighScore = (score) => {
    const leaderboard = getAll();

    if (score === 0) {
        return false;
    }

    return leaderboard.length < MAX_SCORES || score > leaderboard[leaderboard.length - 1].score;
};

const save = (name, score) => {
    const id = Date.now();
    const leaderboard = [...getAll(), { id, name, score }]
        .sort((a, b) => b.score - a.score)
        .slice(0, MAX_SCORES);

    localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(leaderboard));
    return id;
};

export default {
    getAll,
    isHighScore,
    save,
};
