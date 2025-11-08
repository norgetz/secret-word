// O CÓDIGO A SEGUIR PERMANECE IGUAL AO DA RESPOSTA ANTERIOR
// MAS AGORA USANDO O NOVO 'wordService.js' COM FETCH REAL.

import { useCallback, useEffect, useState } from "react";

// components
import StartScreen from "./components/StartScreen";
import Game from "./components/Game";
import GameOver from "./components/GameOver";

// styles
import "./App.css";

// Missão 3: Importando o serviço da API com FETCH REAL
import { getWordsFromApi } from "./services/wordService";

const stages = [
  { id: 1, name: "start" },
  { id: 2, name: "game" },
  { id: 3, name: "end" },
];

function App() {
  const [gameStage, setGameStage] = useState(stages[0].name);
  
  // Missão 3: O estado 'words' é carregado de forma assíncrona.
  const [words, setWords] = useState(null); 
  const [loading, setLoading] = useState(true); // Estado de carregamento

  const [pickedWord, setPickedWord] = useState("");
  const [pickedCategory, setPickedCategory] = useState("");
  const [letters, setLetters] = useState([]);

  const [guessedLetters, setGuessedLetters] = useState([]);
  const [wrongLetters, setWrongLetters] = useState([]);
  
  // Missão 1: Dificuldade
  const [difficulty, setDifficulty] = useState("medium");
  const [guesses, setGuesses] = useState(0); 
  // Fim Missão 1

  const [score, setScore] = useState(0);
  
  // Missão 3: useEffect para carregar as palavras da API
  useEffect(() => {
    const loadWords = async () => {
      setLoading(true);
      const data = await getWordsFromApi();
      setWords(data);
      setLoading(false);
    };
    
    loadWords();
  }, []); 

  const pickWordAndCategory = useCallback(() => {
    if (!words) {
      console.error("Palavras não carregadas!");
      return { category: "", word: "" };
    }
    
    const categories = Object.keys(words);
    const category =
      categories[Math.floor(Math.random() * Object.keys(categories).length)];

    const word =
      words[category][Math.floor(Math.random() * words[category].length)];

    return { category, word };
  }, [words]); 

  const startGame = useCallback(() => {
    if (!words) return; 

    setGuessedLetters([]);
    setWrongLetters([]);

    const { category, word } = pickWordAndCategory();

    let wordLetters = word.split("");
    wordLetters = wordLetters.map((l) => l.toLowerCase());

    setPickedCategory(category);
    setPickedWord(word);
    setLetters(wordLetters);

    // Missão 1: Define as tentativas iniciais baseadas na dificuldade
    let initialGuesses = 3; 
    if (difficulty === "easy") {
        initialGuesses = 5;
    } else if (difficulty === "hard") {
        initialGuesses = 2;
    }
    setGuesses(initialGuesses); 
    // Fim Missão 1

    setGameStage(stages[1].name);
  }, [pickWordAndCategory, difficulty, words]); 

  const verifyLetter = (letter) => {
    const normalizedLetter = letter.toLowerCase();

    if (
      guessedLetters.includes(normalizedLetter) ||
      wrongLetters.includes(normalizedLetter)
    ) {
      return;
    }

    if (letters.includes(normalizedLetter)) {
      setGuessedLetters((actualGuessedLetters) => [
        ...actualGuessedLetters,
        normalizedLetter,
      ]);
    } else {
      setWrongLetters((actualWrongLetters) => [
        ...actualWrongLetters,
        normalizedLetter,
      ]);

      setGuesses((actualGuesses) => actualGuesses - 1);
    }
  };
  
  // Missão 2: Nova função para lidar com letras do teclado (virtual ou físico)
  const handleLetterInput = (letter) => {
    verifyLetter(letter);
  };
  // Fim Missão 2

  const retry = () => {
    setScore(0);
    setGameStage(stages[0].name); 
  };

  // useEffect para a condição de derrota e para salvar o high score
  useEffect(() => {
    if (guesses === 0) {
      const currentHighScore = parseInt(localStorage.getItem("highscore")) || 0;

      if (score > currentHighScore) {
        localStorage.setItem("highscore", score);
      }

      setGuessedLetters([]);
      setWrongLetters([]);
      setGameStage(stages[2].name);
    }
  }, [guesses, score]); 

  // useEffect para a condição de vitória
  useEffect(() => {
    const uniqueLetters = [...new Set(letters)];

    if (letters.length > 0 && guessedLetters.length === uniqueLetters.length) {
      setScore((actualScore) => (actualScore += 100));
      startGame();
    }
  }, [guessedLetters, letters, startGame]);

  // Missão 3: Tela de Carregamento
  if (loading) {
    return <div className="loading-screen">
      <h1>Carregando Palavras...</h1>
      <p>Aguarde enquanto buscamos os dados da API 📡</p>
      </div>;
  }
  // Fim Missão 3

  return (
    <div className="App">
      {gameStage === "start" && (
        <StartScreen 
            startGame={startGame} 
            setDifficulty={setDifficulty}
            difficulty={difficulty}
        />
      )}
      {gameStage === "game" && (
        <Game
          verifyLetter={handleLetterInput} 
          pickedWord={pickedWord}
          pickedCategory={pickedCategory}
          letters={letters}
          guessedLetters={guessedLetters}
          wrongLetters={wrongLetters}
          guesses={guesses}
          score={score}
        />
      )}
      {gameStage === "end" && <GameOver retry={retry} score={score} />}
    </div>
  );
}

export default App;