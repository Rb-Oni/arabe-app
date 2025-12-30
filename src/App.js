import React, { useState, useEffect } from "react";

const DIALECTS = [
    { name: "Egyptian", code: "egyptian", flag: "🇪🇬" },
    { name: "Darija", code: "darija", flag: "🇲🇦" },
    { name: "Modern Standard", code: "modern-standard-arabic", flag: "🕌" },
];

function App() {
    const [dialect, setDialect] = useState(DIALECTS[0].code);
    const [words, setWords] = useState([]);
    const [currentWord, setCurrentWord] = useState(null);
    const [input, setInput] = useState("");
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(true);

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
        setResult(
            normalizedInput === correct
                ? "✅ Correct !"
                : `❌ Faux. Réponse correcte : ${currentWord.transliteration}`
        );
    };

    const nextWord = () => {
        if (words.length === 0) return;
        setCurrentWord(words[Math.floor(Math.random() * words.length)]);
        setInput("");
        setResult(null);
    };

    const playAudio = () => {
        if (currentWord?.audioUrl) new Audio(currentWord.audioUrl).play();
    };

    if (loading) {
        return <div style={styles.container}>Chargement des mots…</div>;
    }

    if (!currentWord) {
        return (
            <div style={styles.container}>
                Impossible de charger le vocabulaire.
            </div>
        );
    }

    return (
        <div style={styles.container}>
            <h1>Apprendre l’arabe</h1>

            {/* Sélection du dialecte avec drapeaux */}
            <div style={styles.dialectContainer}>
                {DIALECTS.map((d) => (
                    <button
                        key={d.code}
                        onClick={() => setDialect(d.code)}
                        style={{
                            ...styles.dialectButton,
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
                onChange={(e) => setInput(e.target.value)}
                style={styles.input}
            />

            <button onClick={checkAnswer} style={styles.button}>
                Vérifier
            </button>

            {result && <p>{result}</p>}

            <button onClick={nextWord} style={styles.buttonSecondary}>
                Mot suivant
            </button>

            <p style={{ marginTop: "10px", fontSize: "14px" }}>
                Total mots : {words.length}
            </p>
        </div>
    );
}

const styles = {
    container: {
        textAlign: "center",
        marginTop: "40px",
        fontFamily: "Arial",
    },
    dialectContainer: {
        marginBottom: "20px",
    },
    dialectButton: {
        margin: "0 5px",
        padding: "6px 12px",
        cursor: "pointer",
        fontSize: "16px",
    },
    word: {
        fontSize: "48px",
        margin: "20px",
    },
    audioButton: {
        margin: "10px",
        padding: "6px 12px",
        fontSize: "18px",
        cursor: "pointer",
    },
    input: {
        padding: "10px",
        fontSize: "16px",
        width: "280px",
    },
    button: {
        margin: "10px",
        padding: "10px 20px",
        fontSize: "16px",
    },
    buttonSecondary: {
        marginTop: "20px",
        padding: "8px 16px",
    },
};

export default App;
