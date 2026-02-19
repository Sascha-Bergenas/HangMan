import { useState } from "react";
import "./App.css";
import words from "./wordList.json";
import HangmanDrawing from "./HangmanDrawing";
import HangmanWord from "./HangmanWord";
import Keyboard from "./Keyboard";

function App() {
  const [wordsToGuess, setWordsToGet] = useState(() => {
    return words[Math.floor(Math.random() * words.length)];
  });
  // Lagrar gissade bokstäver i en tom array
  const [guesseLetters, setGuesseLetters] = useState<string[]>([]);

  console.log(wordsToGuess);
  return (
    <div
      style={{
        maxWidth: "800px",
        display: "flex",
        flexDirection: "column",
        gap: "2rem",
        margin: "0 auto",
        alignItems: "center"
      }}
    >
      <div
        style={{
          fontSize: "2rem",
          textAlign: "center"
        }}
      >
        Lose Win
      </div>
      <HangmanDrawing />
      <HangmanWord />
      <Keyboard />
    </div>
  );
}

export default App;
