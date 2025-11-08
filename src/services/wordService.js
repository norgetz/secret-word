// URL da API externa que retorna palavras aleatórias em Português do Brasil.
// Solicita 5 palavras (number=5).
const API_URL = "https://random-word-api.herokuapp.com/word?number=5&lang=pt-br"; 

export const getWordsFromApi = async () => {
    try {
        const response = await fetch(API_URL);
        
        if (!response.ok) {
            // Se houver erro de HTTP (ex: 404, 500), lançamos um erro.
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        // A API retorna um array simples de strings (ex: ["palavra1", "palavra2", ...])
        const wordList = await response.json();
        
        // O jogo Secret Word precisa do formato: {categoria: [palavras]}
        // Vamos formatar os dados para se adequar à lógica do App.jsx
        
        // Categoria e Dica fixas, já que a API não fornece uma.
        const categoryName = "Palavra Aleatória";
        
        // Converte o array de palavras em um objeto no formato esperado pelo App.jsx
        const formattedWords = {
            [categoryName]: wordList.map(word => 
                word.charAt(0).toUpperCase() + word.slice(1).toLowerCase() // Capitaliza a primeira letra
            ),
        };

        console.log("Palavras carregadas da API externa com sucesso.", formattedWords);
        
        return formattedWords;
        
    } catch (error) {
        console.error("Falha na chamada da API externa.", error);
        
        // Fallback: Se a API falhar, usamos palavras de emergência (mock).
        const FALLBACK_WORDS = {
            erro: ["Api", "Falhou", "Tente", "Novamente", "Offline"],
        };
        
        return FALLBACK_WORDS;
    }
};