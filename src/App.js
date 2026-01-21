import React, { useState } from "react";
import { allWords, hskLevels } from "./data";
import "./App.css";

function App() {
  const [level, setLevel] = useState("all");
  const [card, setCard] = useState(null);
  const [showBack, setShowBack] = useState(false);

  const getWordList = () => {
    if (level === "all") return allWords;
    return hskLevels[level];
  };

  const nextCard = () => {
    const words = getWordList();
    const randomIndex = Math.floor(Math.random() * words.length);
    setCard(words[randomIndex]);
    setShowBack(false);
  };

  const flipCard = () => {
    if (card) setShowBack(!showBack);
  };

  return (
    <div className="container">
      <h1>Chinese Flashcards</h1>

      <select value={level} onChange={(e) => setLevel(e.target.value)}>
        <option value="all">All (HSK 1–3)</option>
        <option value="hsk1">HSK 1</option>
        <option value="hsk2">HSK 2</option>
        <option value="hsk3">HSK 3</option>
      </select>

      <button onClick={nextCard}>Next Card</button>

      {card && (
        <div className="card" onClick={flipCard}>
          {!showBack ? (
            <div className="hanzi">{card.hanzi}</div>
          ) : (
            <div className="back">
              <p><strong>Pinyin:</strong> {card.pinyin}</p>
              <p><strong>Meaning:</strong> {card.meaning}</p>
            </div>
          )}
        </div>
      )}

      <p className="hint">Click the card to flip</p>
    </div>
  );
}

export default App;
