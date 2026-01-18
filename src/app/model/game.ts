export interface Game {
    // Atributs obligatoris
    id: number,
    title: string,
    thumbnail: string,
    short_description: string,
    genre: string,
    platform: string,
    publisher: string,
    developer: string,
    release_date: string,

    // Atributs opcionals
    status?: string,
    description?: string,
    minimum_system_requirements?: any // Retorna objacte, massa simple per tipar-la.
    screenshots?: any[], // Retorna array de objecte, massa simple per tipar-la
    game_url?: string

    // Favorit
    favorite?: boolean
}

export const EMPTY_GAME: Game = {
  id: 0,
  title: '',
  thumbnail: '',
  short_description: '',
  genre: '',
  platform: '',
  publisher: '',
  developer: '',
  release_date: '',

  status: '',
  description: '',
  minimum_system_requirements: {},
  screenshots: [],
  game_url: ''
};