import { useState } from "react";
import words from "./wordList.json";
import HangmanDrawing from "./HangmanDrawing";
import HangmanWord from "./HangmanWord";
import Keyboard from "./Keyboard";

function App() {
  const [wordToGuess, setWordToGet] = useState(() => {
    return words[Math.floor(Math.random() * words.length)];
  });
  // Lagrar gissade bokstäver i en tom array
  const [guessedLetters, setGuessedLetters] = useState<string[]>([]);

  // alla letters vi gissat, filtrera dem, med letters som inte finns i word
  const inCorrectLetters = guessedLetters.filter(
    (letter) => !wordToGuess.includes(letter)
  );

  console.log(wordToGuess);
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
      {/*HangManDrawing komponent med numberOfGuesses prop, 
      length kontrollerar hur många element som finns i arrayn inCorrectLetters, 
      inCorrectLetters = antal felgissningar */}
      <HangmanDrawing numberOfGuesses={inCorrectLetters.length} />
      <HangmanWord guessedLetters={guessedLetters} wordToGuess={wordToGuess} />
      <div style={{ alignSelf: "stretch" }}>
        <Keyboard />
      </div>
    </div>
  );
}

export default App;
