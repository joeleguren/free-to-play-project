import { computed, Injectable, Signal, signal, WritableSignal } from '@angular/core';
import { Game } from '../model/game';
import { GamesList } from '../view/games-list/games-list';

@Injectable({
  providedIn: 'root',
})
export class GameLibraryManager {
  private readonly FAVORITES_ARR_NAME: string = "FREE_TO_PLAY-FAVORITE-GAMES";
  private _favoriteGames: WritableSignal<Game[]> = signal<Game[]>([]);
  private _favoriteCategory: Signal<string>;

  constructor() {
    this.loadFavorites();

    /**
     * Retorna la categoria preferida, basant-se en la categoria de l'últim joc afegit
     * @returns Retorna la categoria del primer joc de la llista si existeix, sinò retorna ""
     */
    this._favoriteCategory = computed<string>(() => {
      if (this._favoriteGames().length >= 1) {
        console.log("La categoria favorita es " + this._favoriteGames()[0].genre);

        return this._favoriteGames()[0].genre;
      } else {
        console.log("No hi ha categoria favorita perque no hi ha favorits");
        return "";
      }
    });
  }

  public get favoriteGames(): WritableSignal<Game[]> {
    return this._favoriteGames;
  }

  public get favoriteCategory(): Signal<string> {
    return this._favoriteCategory;
  }

  private loadFavorites() {
    let raw = localStorage.getItem(this.FAVORITES_ARR_NAME);

    if (raw) {
      this._favoriteGames.set(JSON.parse(raw));
    }
  }

  public addGame(game: Game) {
    game.favorite = true;
    
    // L'afegeixo a la llista de favorits a l'inici.
    // Important forçar canvi referència.
    this._favoriteGames.update((games: Game[]) => [game, ...games]);

    // Guardem la llista de jocs
    this.saveGames();
  }

  public removeGame(game: Game) {
    // Eliminem el joc favorit, fent un filtre dels jocs que no són el favorit
    this._favoriteGames.update((games) => {
      // Aquest filter fa canviar de referència i per això mantenim reactivitat
      return games.filter(g => g.id !== game.id);
    });
    this.saveGames();
  }

  /**
   * Comprova si el joc existeix a la biblioteca
   * @param gameId Id del joc a comprovar
   * @returns True si existeix
   */
  public isFavorite(gameId: number): boolean {
    // Retorna true si el joc es favorit
    return this._favoriteGames().some(g => g.id === gameId);
  }

  private saveGames() {
    localStorage.setItem(this.FAVORITES_ARR_NAME, JSON.stringify(this._favoriteGames()));
  }

  /**
   * Recorre tots els jocs, i per cadascún, comprova si existeix a la biblioteca, si és així, el marca en favorit
   * @param games Llista de jocs a marcar
   * @returns La llista de jocs, amb els jocs marcats com a favorits si fos el cas
   */
  public markFavorites(games: Game[]): Game[] {
    return games.map(game => ({
      ...game,
      favorite: this.isFavorite(game.id)
    }));
  }

  public getIconsOfPlatforms(game: Game) {
    return GamesList.getPlatformIcons(game);
  }
}
