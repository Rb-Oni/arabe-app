import React, {useState, useEffect} from "react";

const DIALECTS = [
    {name: "Modern Standard", code: "modern-standard-arabic", flag: "🕌"},
    {name: "Egyptian", code: "egyptian", flag: "🇪🇬"},
    {name: "Moroccan", code: "darija", flag: "🇲🇦"},
    {name: "Levantine", code: "levantine", flag: "🇱🇧"},
];

function App() {
    const [dialect, setDialect] = useState(DIALECTS[0].code);
    const [words, setWords] = useState([]);
    const [currentWord, setCurrentWord] = useState(null);
    const [input, setInput] = useState("");
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(true);
    const [score, setScore] = useState(0);

    useEffect(() => {
        const fetchWords = async () => {
            setLoading(true);
            try {
                const response = await fetch(
                    `https://egyptian-arabic-vocab-selmetwa.koyeb.app/vocab/${dialect}/all`
                );
                const data = await response.json();
                setWords(data);
                setCurrentWord(data[Math.floor(Math.random() * data.length)]);
                setInput("");
                setResult(null);
                setScore(0);
            } catch (err) {
                console.error("Erreur en récupérant les mots", err);
            } finally {
                setLoading(false);
            }
        };
        fetchWords();
    }, [dialect]);

    const checkAnswer = () => {
        if (!currentWord) return;
        const normalizedInput = input.trim().toLowerCase();
        const correct = currentWord.transliteration.toLowerCase();
        if (normalizedInput === correct) {
            setResult("✅ Correct !");
            setScore(prev => prev + 1);
        } else {
            setResult(`❌ Faux. Réponse correcte : ${currentWord.transliteration}`);
        }
    };

    const nextWord = () => {
        if (words.length === 0) return;
        setCurrentWord(words[Math.floor(Math.random() * words.length)]);
        setInput("");
        setResult(null);
    };

    const playAudio = () => {
        if (currentWord?.audioUrl) {
            new Audio(currentWord.audioUrl).play();
            setInput("");
            setResult(null);
        }
    };

    if (loading) return <div style={styles.container}>Chargement des mots…</div>;
    if (!currentWord)
        return <div style={styles.container}>Impossible de charger le vocabulaire.</div>;

    return (
        <div style={styles.container}>
            <h1>Exercice de lecture de mots arabes</h1>

            <div style={styles.dialectContainer}>
                {DIALECTS.map(d => (
                    <button
                        key={d.code}
                        onClick={() => setDialect(d.code)}
                        style={{
                            ...styles.dialectButton,
                            backgroundColor: d.code === dialect ? "#4caf50" : "#eee",
                            color: d.code === dialect ? "white" : "black",
                            fontWeight: d.code === dialect ? "bold" : "normal",
                        }}
                    >
                        {d.flag} {d.name}
                    </button>
                ))}
            </div>

            <div style={styles.word}>{currentWord.arabic}</div>

            {currentWord.audioUrl && (
                <button onClick={playAudio} style={styles.audioButton}>
                    🔊 Écouter
                </button>
            )}

            <input
                type="text"
                placeholder="Écris la translittération"
                value={input}
                onChange={e => setInput(e.target.value)}
                style={{
                    ...styles.input,
                    borderColor:
                        result?.startsWith("✅") ? "green" :
                            result?.startsWith("❌") ? "red" : "#ccc",
                }}
            />

            <div style={styles.buttonGroup}>
                <button onClick={checkAnswer} style={styles.primaryButton}>
                    Vérifier
                </button>
                <button onClick={nextWord} style={styles.secondaryButton}>
                    Mot suivant
                </button>
            </div>

            {result && (
                <p
                    style={{
                        color: result.startsWith("✅") ? "green" : "red",
                        fontWeight: "bold",
                        marginTop: "10px",
                    }}
                >
                    {result}
                </p>
            )}

            <p style={{marginTop: "15px", fontSize: "16px"}}>Score : {score}</p>
            <p style={{marginTop: "5px", fontSize: "14px"}}>
                Total mots : {words.length}
            </p>
        </div>
    );
}

const styles = {
    container: {textAlign: "center", marginTop: "40px", fontFamily: "Arial"},
    dialectContainer: {marginBottom: "20px"},
    dialectButton: {
        margin: "0 5px",
        padding: "6px 12px",
        cursor: "pointer",
        fontSize: "16px",
        border: "none",
        borderRadius: "4px"
    },
    word: {fontSize: "48px", margin: "20px"},
    audioButton: {
        margin: "10px",
        padding: "10px 20px",
        fontSize: "16px",
        cursor: "pointer",
        backgroundColor: "#9c27b0",
        color: "white",
        border: "none",
        borderRadius: "5px",
        fontWeight: "bold"
    },
    input: {padding: "10px", fontSize: "16px", width: "280px", border: "2px solid #ccc", borderRadius: "4px"},
    buttonGroup: {display: "flex", justifyContent: "center", gap: "10px", marginTop: "15px"},
    primaryButton: {
        padding: "10px 20px",
        fontSize: "16px",
        cursor: "pointer",
        backgroundColor: "#2196f3",
        color: "white",
        border: "none",
        borderRadius: "5px",
        fontWeight: "bold"
    },
    secondaryButton: {
        padding: "10px 20px",
        fontSize: "16px",
        cursor: "pointer",
        backgroundColor: "#ff9800",
        color: "white",
        border: "none",
        borderRadius: "5px",
        fontWeight: "bold"
    },
};

export default App;
