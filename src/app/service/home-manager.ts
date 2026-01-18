import { HttpClient } from '@angular/common/http';
import { computed, effect, inject, Injectable, Query, signal, Signal, WritableSignal } from '@angular/core';
import { GamesQuery } from '../model/games-query';
import { API_CONFIG } from '../config/config';
import { Game } from '../model/game';
import { GameLibraryManager } from './game-library-manager';

@Injectable({
  providedIn: 'root',
})
export class HomeManager {
  private readonly RPG_VALUE: string = "RPG";
  private readonly ARPG_VALUE: string = "ARPG";
  private readonly RPG_NEW_VALUE: string = "action-rpg";

  private _gameLibraryManager: GameLibraryManager = inject(GameLibraryManager);

  private _http: HttpClient = inject(HttpClient); 
  private _popularGames: WritableSignal<Game[]> = signal<Game[]>([]);
  private _lastGames: WritableSignal<Game[]> = signal<Game[]>([]);
  private _recommendedGames: WritableSignal<Game[]> = signal<Game[]>([]);
  private _favoriteCategory: Signal<string>;

  constructor() {
    this.getPopularGames();
    this.getLastGames();
    this._favoriteCategory = this._gameLibraryManager.favoriteCategory;

    effect(() => {
      if (this._favoriteCategory()) { // Si hi ha categoria preferida
        this.getRecommendedGames();
      } else {
        this._recommendedGames.set([]);
      }
    });
  }

  public get popularGames(): Signal<Game[]> {
    return computed(() => {
      return this._gameLibraryManager.markFavorites(this._popularGames.asReadonly()());
    }); 
  }

  public get lastGames(): Signal<Game[]> {
    return computed(() => {
      return this._gameLibraryManager.markFavorites(this._lastGames.asReadonly()());
    });
  }

  public get recommendedGames(): Signal<Game[]> {
    // return this._recommendedGames;
    return computed(() => {
      return this._gameLibraryManager.markFavorites(this._recommendedGames()); 
    });
  }

  public getPopularGames() {
    let query: GamesQuery = new GamesQuery(API_CONFIG.BASE_URL + API_CONFIG.ENDPOINTS.GAMES,
      "",
      "",
      API_CONFIG.PARAMS.SORT + "=popularity");
  
    let subscription = this._http.get<Game[]>(query.getQuery(), { headers: API_CONFIG.HEADERS }).subscribe({
      next: (response: any) => {
        console.log("He rebut resposta de jocs populars"); 
        this._popularGames.set(response);  
        subscription.unsubscribe();
      },
      error: (error: any) => {
        console.error("No he rebut resposta jocs populars " + error);
        this._popularGames.set([]);
        subscription.unsubscribe();
      },
      complete: () => {}
    });
  }

  public getLastGames() {
    let query: GamesQuery = new GamesQuery(API_CONFIG.BASE_URL + API_CONFIG.ENDPOINTS.GAMES,
      "",
      "",
      API_CONFIG.PARAMS.SORT + "=release-date");

    let subscription = this._http.get<Game[]>(query.getQuery(), { headers: API_CONFIG.HEADERS }).subscribe({
    next: (response: any) => {
      console.log("He rebut resposta dels últims jocs");
      this._lastGames.set(response);
      subscription.unsubscribe();
    },
    error: (error: any) => {
      console.error("No he rebut resposta dels últims jocs " + error);
      this._lastGames.set([]);
      subscription.unsubscribe();
    },
    complete: () => {}
    });
  }

  public getRecommendedGames() {

    if (this._favoriteCategory()) { 
      let gameFavoriteCategory: string = this._favoriteCategory();

      // Aqui hi ha un petit buit de l'API, no existeix categoria RPG, però hi ha jocs que la contenen.
      if(gameFavoriteCategory == this.RPG_VALUE || gameFavoriteCategory == this.ARPG_VALUE) {
        gameFavoriteCategory = this.RPG_NEW_VALUE;
      }

      // Aquesta consulta, retorna una llista de jocs, la categoria recomanada, i ordenat per popularitat
      let query: GamesQuery = new GamesQuery(API_CONFIG.BASE_URL + API_CONFIG.ENDPOINTS.GAMES,
        "",
        API_CONFIG.PARAMS.CATEGORY + "=" + gameFavoriteCategory,
        API_CONFIG.PARAMS.SORT + "=popularity");

      let subscription = this._http.get<Game[]>(query.getQuery(), { headers: API_CONFIG.HEADERS }).subscribe({
      next: (response: any) => {
        console.log("He rebut resposta dels jocs recomanats");
        this._recommendedGames.set(response);
        subscription.unsubscribe();
      },
      error: (error: any) => {
        console.error("No he rebut resposta dels jocs recomanats " + error);
        this._recommendedGames.set([]);
        subscription.unsubscribe();
      },
      complete: () => {}
      });
    }
  }
  
  public isFavoriteGame(game: Game): boolean {
    return this._gameLibraryManager.isFavorite(game.id);
  }

  public addFavoriteGame(game: Game) {
    return this._gameLibraryManager.addGame(game);
  }

  public removeFavoriteGame(game: Game) {
    return this._gameLibraryManager.removeGame(game);
  }
}
