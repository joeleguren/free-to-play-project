export const API_CONFIG = {
  BASE_URL: "https://free-to-play-games-database.p.rapidapi.com/api",

  ENDPOINTS: {
    GAMES: "/games", // Llistat complet de jocs
    GAME: "/game", // Detalls d’un joc
  },
  PARAMS: {
    CATEGORY: "category", // Paràmetre per especificar categoria
    PLATFORM: "platform", // Paràmetre per especificar plataforma
    SORT: "sort-by" // Paràmetre per especificar criteri d'ordenació
  },
  HEADERS: {
    'X-RapidAPI-Key': '920c70453dmshf42e9770bf35d43p170dffjsn1364326b4df7',  
    'X-RapidAPI-Host': 'free-to-play-games-database.p.rapidapi.com'
  }
};