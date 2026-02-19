//TypeScript-typ för props
type HangedManWordProps = {
  // guessedLetters måste vara en array som bara innehåller string
  guessedLetters: string[];
  // Måste vara en string
  wordToGuess: string;
};

const HangmanWord = ({ guessedLetters, wordToGuess }: HangedManWordProps) => {
  return (
    <div
      style={{
        display: "flex",
        gap: ".25em",
        fontSize: "6rem",
        fontWeight: "bold",
        textTransform: "uppercase",
        fontFamily: "monospace"
      }}
    >
      {/*split("") delar upp word bokstav för bokstav (letter),
       map går igenom varje letter en och en,. 
       index blir varje bokstavs unika position */}
      {wordToGuess.split("").map((letter, index) => (
        <span style={{ borderBottom: ".1em solid black" }} key={index}>
          {/*För varje bokstav skapas en span för underlinen för en av bokstäverna man gissar,
          och inuti den span finns en till span som inehåller själva bokstaven(letter). */}
          <span
            style={{
              visibility: guessedLetters.includes(letter) ? "visible" : "hidden"
            }}
          >
            {letter}
          </span>
          {/*Bokstaven visas bara om den finns med i guessedLetters array,
          annars är den dold.
           kontrolleras med guessedLetters.includes(letter) */}
        </span>
      ))}
    </div>
  );
};
export default HangmanWord;
