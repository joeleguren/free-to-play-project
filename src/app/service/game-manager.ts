import { HttpClient, HttpHeaders } from '@angular/common/http';
import { computed, inject, Injectable, Signal, signal, WritableSignal } from '@angular/core';
import { EMPTY_GAME, Game } from '../model/game';
import { GamesQuery } from '../model/games-query';
import { GamesFilter } from '../model/games-filter';
import { API_CONFIG } from '../config/config';
import { GameLibraryManager } from './game-library-manager';

@Injectable({
  providedIn: 'root',
})
export class GameManager {
  private readonly PLATFORMS: GamesFilter[] = [
    {value: "pc", label: "PC"}, 
    {value: "browser", label: "Browser"}
  ];

  private readonly CATEGORIES: GamesFilter[] =  [
    {value:"mmo",label:"MMO"}, {value:"mmorpg",label:"MMORPG"}, {value:"shooter",label:"Shooter"},
    {value:"strategy",label:"Strategy"}, {value:"moba",label:"MOBA"}, {value:"card",label:"Card Games"},
    {value:"racing",label:"Racing"}, {value:"sports",label:"Sports"}, {value:"social",label:"Social"},
    {value:"fighting",label:"Fighting"}, {value:"mmofps",label:"MMOFPS"}, {value:"action-rpg",label:"Action RPG"},
    {value:"sandbox",label:"Sandbox"}, {value:"open-world",label:"Open World"}, {value:"survival",label:"Survival"},
    {value:"battle-royale",label:"Battle Royale"}, {value:"mmotps",label:"MMOTPS"}, {value:"anime",label:"Anime"},
    {value:"pvp",label:"PvP"}, {value:"pve",label:"PvE"}, {value:"pixel",label:"Pixel"}, {value:"mmorts",label:"MMORTS"},
    {value:"fantasy",label:"Fantasy"}, {value:"sci-fi",label:"Sci-Fi"}, {value:"action",label:"Action"},
    {value:"voxel",label:"Voxel"}, {value:"zombie",label:"Zombie"}, {value:"turn-based",label:"Turn-Based"},
    {value:"first-person",label:"First Person"}, {value:"third-person",label:"Third Person"},
    {value:"top-down",label:"Top-Down"}, {value:"3d",label:"3D Graphics"}, {value:"2d",label:"2D Graphics"},
    {value:"tank",label:"Tank"}, {value:"space",label:"Space"}, {value:"sailing",label:"Sailing"},
    {value:"side-scroller",label:"Side Scroller"}, {value:"superhero",label:"Superhero"}, {value:"permadeath",label:"Permadeath"}
  ];
  private readonly SORTING_CRITERIA: GamesFilter[] = [
    { "value": "relevance", "label": "Relevance" },
    { "value": "release-date", "label": "Release Date" },
    { "value": "popularity", "label": "Popularity" },
    { "value": "alphabetical", "label": "Alphabetical" }
  ]

  private readonly ITEMS_PER_PAGE: number = 28;

  private _http: HttpClient = inject(HttpClient);
  private _gameLibraryManager: GameLibraryManager = inject(GameLibraryManager);

  private _games: WritableSignal<Game[]> = signal<Game[]>([]);
  private _error: WritableSignal<boolean> = signal<boolean>(false);
  private _game: WritableSignal<Game>;
  private _search: WritableSignal<string> = signal<string>("");
  private _loadedPages: WritableSignal<number> = signal<number>(1);
  private _gamesQuery: WritableSignal<GamesQuery> = signal<GamesQuery>(new GamesQuery(API_CONFIG.BASE_URL + API_CONFIG.ENDPOINTS.GAMES,"","",""));
  

  constructor() {
    this.retrieveGames();
    this._game = signal<Game>(EMPTY_GAME);
  }
  
  public get games(): Signal<Game[]> {
    console.log("Hola sóc el manager de games, la cerca és " + this._search());
    // this._loadedPages.update((loadPages) => { return loadPages+1});

    console.log("Vas per la pàgina " + this._loadedPages());

    return computed(() => { 
      const games = this._games();
      // Creem una còpia , i a més es suscriu. Filtra per el "search" i calcula els elements a mostrar amb les pàgines carregades i els items per pàgina
      // Després de tot això, marca els favorits.
      return this._gameLibraryManager.markFavorites(games.filter(game => game.title.toUpperCase().includes(this._search().toUpperCase()) ||
        game.short_description.toUpperCase().includes(this._search().toUpperCase()))
        .slice(0,(this.ITEMS_PER_PAGE*this._loadedPages())));
    });
  }

  public get game(): WritableSignal<Game> {
    return this._game;
  }

  public get search(): WritableSignal<string> {
    return this._search
  }

  public set search(search: string) {
    this._search.set(search);
  }

  public get loadedPages(): WritableSignal<number> {
    return this._loadedPages;
  }

  public set loadedPages(loadedPages: number) {
    this._loadedPages.set(loadedPages);
  }

  public retrieveGames() {
    console.log(this._gamesQuery().getQuery());

    let subcription = this._http.get<Game[]>(this._gamesQuery().getQuery(), { headers: API_CONFIG.HEADERS }).subscribe({
      // Com no sabem que retorna, rebem "any" del response (aquesta es la resposta del get.)
      next: (response: any) => {

        this._games.set(response);
        this._error.set(false);

        console.log("He agafat " + this._games().length + " games");
        subcription.unsubscribe();
      },
      error: (error: any) => {
        this._error.set(true);
        this._games.set([]);
        console.error("Ha ocurrido un error:", error);
        subcription.unsubscribe();
      },
      complete: () => {}
    })
  }

  public retrieveGame(id: number) {
    let query: string = API_CONFIG.BASE_URL + API_CONFIG.ENDPOINTS.GAME + "?id=" + id;
    console.log(query);

    let subcription = this._http.get<Game>(query, { headers: API_CONFIG.HEADERS}).subscribe({
      next: (response: any) => {
        this._game.set(response);
        this._error.set(false);
        console.log("He agafat el game " + this._game().title);
        subcription.unsubscribe();
      },
      error: (error: any) => {
        this._error.set(true);
        this._game.set(EMPTY_GAME)
        console.error("Ha hagut un error " + error);
        subcription.unsubscribe();
      },
      complete: () => {}
    });
  }

  public loadNewPage() {
    this._loadedPages.update((loadPages) => { return loadPages+1});
  }

  /**
   * 
   * @returns Nombre total de jocs aplicant cercador
   */
  public totalGames(): Signal<number> {
     const games = this._games();
      return signal(games.filter(game => game.title.toUpperCase().includes(this._search().toUpperCase()) ||
        game.short_description.toUpperCase().includes(this._search().toUpperCase()))
        .length).asReadonly(); // Retorna llargada segons cerca
  }

  public getPlatforms(): Signal<GamesFilter[]> {
    // return signal(this._games().map(game => game.platform)
    //   .sort() // Ordenem per a que el nostre filter següent funcioni bé
    //   .filter((platform, index, arr) => index === 0 || platform !== arr[index - 1])) // Si es la primera posició o la plataforma es diferent a la plataforma anterior
    //   .asReadonly();
    return signal<GamesFilter[]>(this.PLATFORMS);
  } 

  public getGenres(): Signal<GamesFilter[]> {
    // return signal(this._games().map(game => game.genre)
    //   .sort() // Ordenem per a que el nostre filter següent funcioni bé
    //   .filter((genre, index, arr) => index === 0 || genre !== arr[index - 1])) // Si es la primera posició o el génere es diferent al génere anterior
    //   .asReadonly();
    return signal<GamesFilter[]>(this.CATEGORIES);
  } 

  // public getPublishers(): Signal<string[]> {
  //   return signal(this._games().map(game => game.publisher)
  //     .sort() // Ordenem per a que el nostre filter següent funcioni bé
  //     .filter((publisher, index, arr) => index === 0 || publisher !== arr[index - 1])) // Si es la primera posició o el publisher es diferent al publisher anterior
  //     .asReadonly();
  // } 

  // public getDevelopers(): Signal<string[]> {
  //   return signal(this._games().map(game => game.developer)
  //     .sort() // Ordenem per a que el nostre filter següent funcioni bé
  //     .filter((developer, index, arr) => index === 0 || developer !== arr[index - 1])) // Si es la primera posició o el developer es diferent al developer anterior
  //     .asReadonly();
  // } 

  public getSortingCriteria(): Signal<GamesFilter[]> {
    return signal<GamesFilter[]>(this.SORTING_CRITERIA);
  }

  public selectPlatform($event: any) {
    this._gamesQuery.update((gamesQuery) => {
      gamesQuery.setPlatform(API_CONFIG.PARAMS.PLATFORM + "=" + $event.target.value);
      // gamesQuery.setPlatform($event.target.value);
      return gamesQuery;
    });
    this.retrieveGames(); // Recarreguem llista jocs
  }

  public selectGenre($event: any) {
    let category: string = API_CONFIG.PARAMS.CATEGORY + "=" + $event.target.value;

    if ($event.target.value == "all") category = "";
    
    this._gamesQuery.update((gamesQuery) => {
      gamesQuery.setCategory(category);
      // gamesQuery.setPlatform($event.target.value);
      return gamesQuery;
    });
    this.retrieveGames(); // Recarreguem llista jocs
  }

  public selectSortingCriteria($event: any) {

    this._gamesQuery.update((gamesQuery) => {
      gamesQuery.setSortingCriteria(API_CONFIG.PARAMS.SORT + "=" + $event.target.value);
      // gamesQuery.setPlatform($event.target.value);
      return gamesQuery;
    });
    this.retrieveGames(); // Recarreguem llista jocs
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
