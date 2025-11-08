import { useState } from "react"; // Removendo useRef, pois não precisamos mais de foco em input
import "./Game.css";

// Missão 2: Definição do teclado virtual (layout QWERTY/AZERTY)
const KEYBOARD = [
    ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
    ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
    ['Z', 'X', 'C', 'V', 'B', 'N', 'M']
];
// Fim Missão 2

const Game = ({
  verifyLetter,
  pickedCategory,
  letters,
  guessedLetters,
  wrongLetters,
  guesses,
  score,
}) => {

  const handleVirtualKeyClick = (key) => {
    verifyLetter(key);
  };
  
  const getLetterStatus = (key) => {
      const lowerKey = key.toLowerCase();
      if (guessedLetters.includes(lowerKey)) {
          return 'guessed';
      }
      if (wrongLetters.includes(lowerKey)) {
          return 'wrong';
      }
      return '';
  }

  return (
    <div className="game">
      <p className="points">
        <span>Pontuação</span>: {score}
      </p>
      <h1>Advinhe a palavra:</h1>
      <h3 className="tip">
        Dica sobre a palavra: <span>{pickedCategory}</span>
      </h3>
      <p>Você ainda tem {guesses} tentativa(s).</p>
      <div className="wordContainer">
        {letters.map((letter, i) =>
          guessedLetters.includes(letter) ? (
            <span className="letter" key={i}>
              {letter}
            </span>
          ) : (
            <span key={i} className="blankSquare"></span>
          )
        )}
      </div>
      
      {/* Missão 2: Remoção do Input de Texto. Agora temos o Teclado Virtual. */}
      <div className="virtual-keyboard-container">
        <p>Clique em uma letra para tentar:</p>
        
        {KEYBOARD.map((row, rowIndex) => (
            <div className="keyboard-row" key={rowIndex}>
                {row.map((key) => (
                    <button
                        key={key}
                        // Verifica o estado (acertada/errada) para desabilitar e estilizar
                        disabled={guessedLetters.includes(key.toLowerCase()) || wrongLetters.includes(key.toLowerCase())}
                        onClick={() => handleVirtualKeyClick(key)}
                        className={`key-button ${getLetterStatus(key)}`}
                    >
                        {key}
                    </button>
                ))}
            </div>
        ))}

      </div>
      {/* Fim Missão 2 */}
      
      <div className="wrongLettersContainer">
        <p>Letras já utilizadas:</p>
        {wrongLetters.map((letter, i) => (
          <span key={i}>{letter}, </span>
        ))}
      </div>
    </div>
  );
};

export default Game;