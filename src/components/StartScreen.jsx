import "./StartScreen.css";

// Missão 1: Recebe setDifficulty e difficulty
const StartScreen = ({ startGame, setDifficulty, difficulty }) => {
  
  // Função auxiliar para mudar o nível
  const handleDifficultyChange = (newDifficulty) => {
    setDifficulty(newDifficulty);
  }
  
  return (
    <div className="start">
      <h1>Secret Word 🤫</h1>
      <p>Escolha a dificuldade e clique para começar a jogar 👇</p>
      
      {/* Missão 1: Container de botões de dificuldade */}
      <div className="difficulty-container">
        <button 
          className={difficulty === "easy" ? "active" : ""}
          onClick={() => handleDifficultyChange("easy")}
        >
          Fácil (5 Vidas)
        </button>
        
        <button 
          className={difficulty === "medium" ? "active" : ""}
          onClick={() => handleDifficultyChange("medium")}
        >
          Médio (3 Vidas)
        </button>

        <button 
          className={difficulty === "hard" ? "active" : ""}
          onClick={() => handleDifficultyChange("hard")}
        >
          Difícil (2 Vidas)
        </button>
      </div>
      
      {/* Botão de Início */}
      <button onClick={startGame}>Começar Jogo</button>
    </div>
  );
};

export default StartScreen;