import { Component, computed, inject, NgModule, Signal, signal, WritableSignal } from '@angular/core';
import { GameManager } from '../../service/game-manager';
import { Game } from '../../model/game';
import { FormsModule } from '@angular/forms';
import { RouterLink } from "@angular/router";
import { GamesFilter } from '../../model/games-filter';
import { faSquareMinus as faSquareMinus } from '@fortawesome/free-solid-svg-icons'
import { faSquarePlus as faSquarePlus } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@Component({
  selector: 'app-games-list',
  imports: [FormsModule, RouterLink, FontAwesomeModule],
  templateUrl: './games-list.html',
  styleUrl: './games-list.css',
})

export class GamesList {
  public squareMinus = faSquareMinus;
  public squarePlus = faSquarePlus;

  private _gameManager: GameManager = inject(GameManager);
  private _games: Signal<Game[]>; 
  private _search: WritableSignal<string> = signal("");
  // private _loadedPages: WritableSignal<number>;

  constructor() {
    this._games = this._gameManager.games;
    this._search = this._gameManager.search;
    // this._loadedPages = this._gameManager.loadedPages;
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

  //  public getPublishers(): Signal<string[]> {
  //   return this._gameManager.getPublishers();
  // } 

  // public getDevelopers(): Signal<string[]> {
  //   return this._gameManager.getDevelopers();
  // } 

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

  
}
