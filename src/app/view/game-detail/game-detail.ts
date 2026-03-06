import { ChangeDetectionStrategy, Component, effect, inject, input, InputSignal, signal, Signal, WritableSignal } from '@angular/core';
import { GameManager } from '../../service/game-manager';
import { EMPTY_GAME, Game } from '../../model/game';
import { faSquareMinus as faSquareMinus } from '@fortawesome/free-solid-svg-icons'
import { faSquarePlus as faSquarePlus } from '@fortawesome/free-solid-svg-icons'
import { faCircleExclamation } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { GamesList } from '../games-list/games-list';

@Component({
  selector: 'app-game-detail',
  imports: [FontAwesomeModule],
  templateUrl: './game-detail.html',
  styleUrl: './game-detail.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GameDetail {
  public squareMinus = faSquareMinus;
  public squarePlus = faSquarePlus;
  public circleExclamationIcon = faCircleExclamation;

  private _gameManager: GameManager = inject(GameManager);
  public id: InputSignal<number> = input.required<number>();
  private _game: WritableSignal<Game> = signal<Game>(EMPTY_GAME);

  constructor() {
    this._game = this._gameManager.game;
    
    effect(() => {
      this._game.set(EMPTY_GAME); // Forçem neteja de l'anterior joc.
      if (this.id()) {
        // let gameId = this.id();
        console.log("El id per parametre es " + this.id());
        this._gameManager.retrieveGame(this.id()!);
      }
      
    })
  }

  public get game(): Signal<Game> {
    return this._game;
  }

  public isFavoriteGame(): boolean {
    return this._gameManager.isFavoriteGame(this._game());
  } 

  public addFavoriteGame() {
    return this._gameManager.addFavoriteGame(this._game());
  }

  public removeFavoriteGame() {
    return this._gameManager.removeFavoriteGame(this._game());
  }

  public getIconsOfPlatforms(game: Game): any[] {
    return GamesList.getPlatformIcons(game);
  }
}
