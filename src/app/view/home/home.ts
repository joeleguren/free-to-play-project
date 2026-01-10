import { Component, inject, signal, Signal, WritableSignal } from '@angular/core';
import { HomeManager } from '../../service/home-manager';
import { Game } from '../../model/game';
import { RouterModule } from '@angular/router';
import { faSquareMinus as faSquareMinus } from '@fortawesome/free-solid-svg-icons'
import { faSquarePlus as faSquarePlus } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@Component({
  selector: 'app-home',
  imports: [RouterModule, FontAwesomeModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  public squareMinus = faSquareMinus;
  public squarePlus = faSquarePlus;

  private _homeManager: HomeManager = inject(HomeManager);
  private _popularGames: Signal<Game[]> = signal<Game[]>([]);
  private _lastGames: Signal<Game[]> = signal<Game[]>([]);
  private _recommendedGames: Signal<Game[]> = signal<Game[]>([]);

  constructor() {
    this._popularGames = this._homeManager.popularGames;
    this._lastGames = this._homeManager.lastGames;
    this._recommendedGames = this._homeManager.recommendedGames;
  }

  public get popularGames(): Signal<Game[]> {
    return this._popularGames;
  }

  public get lastGames(): Signal<Game[]> {
    return this._lastGames;
  }

  public get recommendedGames(): Signal<Game[]> {
    // console.log(JSON.stringify(this._recommendedGames()));
    return this._recommendedGames;
  }
  
  public addFavoriteGame(game: Game) {
    return this._homeManager.addFavoriteGame(game);
  }

  public removeFavoriteGame(game: Game) {
    return this._homeManager.removeFavoriteGame(game);
  }


}
