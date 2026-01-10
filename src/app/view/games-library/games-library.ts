import { Component, inject, Signal, signal, WritableSignal } from '@angular/core';
import { GameLibraryManager } from '../../service/game-library-manager';
import { Game } from '../../model/game';
import { RouterModule } from '@angular/router';
import { faSquareMinus as faSquareMinus } from '@fortawesome/free-solid-svg-icons'
import { faSquarePlus as faSquarePlus } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';


@Component({
  selector: 'app-games-library',
  imports: [RouterModule, FontAwesomeModule],
  templateUrl: './games-library.html',
  styleUrl: './games-library.css',
})
export class GamesLibrary {
  public squareMinus = faSquareMinus;
  public squarePlus = faSquarePlus;

  private _gameLibraryManager: GameLibraryManager = inject(GameLibraryManager);
  private _favoriteGames: WritableSignal<Game[]> = signal<Game[]>([]);

  constructor() {
    this._favoriteGames = this._gameLibraryManager.favoriteGames;
  }

  public get favoriteGames(): Signal<Game[]> {
    return this._favoriteGames;
  }

  public addGame(game: Game) {
    this._gameLibraryManager.addGame(game);
  }

  public removeGame(game: Game) {
    this._gameLibraryManager.removeGame(game);
  }
}
