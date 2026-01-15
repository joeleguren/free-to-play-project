import { Component, computed, inject, NgModule, Signal, signal, WritableSignal } from '@angular/core';
import { GameManager } from '../../service/game-manager';
import { Game } from '../../model/game';
import { FormsModule } from '@angular/forms';
import { RouterLink } from "@angular/router";
import { GamesFilter } from '../../model/games-filter';
import { faSquareMinus as faSquareMinus } from '@fortawesome/free-solid-svg-icons'
import { faSquarePlus as faSquarePlus } from '@fortawesome/free-solid-svg-icons'
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'
import { faWindows } from '@fortawesome/free-brands-svg-icons';
import { faChrome } from '@fortawesome/free-brands-svg-icons';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { Home } from '../home/home';

@Component({
  selector: 'app-games-list',
  imports: [FormsModule, RouterLink, FontAwesomeModule],
  templateUrl: './games-list.html',
  styleUrl: './games-list.css',
})

export class GamesList {
  public squareMinus = faSquareMinus;
  public squarePlus = faSquarePlus;
  public magnifyingGlassIcon = faMagnifyingGlass;
  public static windowsIcon = faWindows;
  public static chromeIcon = faChrome;

  private _gameManager: GameManager = inject(GameManager);
  private _games: Signal<Game[]>; 
  private _search: WritableSignal<string> = signal("");

  constructor() {
    this._games = this._gameManager.games;
    this._search = this._gameManager.search;
  }

  public get search(): WritableSignal<string> {
    return this._search;
  }

  public set search(search: string) {
    this._search.set(search);
  }

  public get games(): Signal<Game[]> {
    return this._games;
  }

  public get windowsIcon(): any {
    return GamesList.windowsIcon;
  }

  public get chromeIcon(): any {
    return GamesList.chromeIcon;
  }
  
  public loadNewPage() {
    this._gameManager.loadNewPage();
  }

  public totalGames(): Signal<number> {
    return this._gameManager.totalGames();
  }

  public getPlatforms(): Signal<GamesFilter[]> {
    return this._gameManager.getPlatforms();
  } 

  public getGenres(): Signal<GamesFilter[]> {
    return this._gameManager.getGenres();
  } 

  public getSortingCriteria(): Signal<GamesFilter[]> {
    return this._gameManager.getSortingCriteria();
  }

  public selectPlatform($event: any) {
    this._gameManager.selectPlatform($event);
  }

  public selectGenre($event: any) {
    this._gameManager.selectGenre($event);
  }

  public selectSortingCriteria($event: any) {
    this._gameManager.selectSortingCriteria($event);
  }

  public addFavoriteGame(game: Game) {
    return this._gameManager.addFavoriteGame(game);
  }

  public removeFavoriteGame(game: Game) {
    return this._gameManager.removeFavoriteGame(game);
  }  

  public getIconsOfPlatforms(game: Game): any[] {
    return GamesList.getPlatformIcons(game);
  }

  public static getPlatformIcons(game: Game): any[] {
    let icons: any[] = [];

    let platforms = game.platform.split(Home.SEPARATOR);

    for (let index = 0; index < platforms.length; index++) {
      if (platforms[index] == Home.WINDOWS_VALUE) {
        icons.push(GamesList.windowsIcon);
      } else {
        icons.push(GamesList.chromeIcon);
      }
    }

    return icons;
  }

}
