import { ChangeDetectionStrategy, Component, inject, Signal, signal, WritableSignal } from '@angular/core';
import { GameLibraryManager } from '../../service/game-library-manager';
import { Game } from '../../model/game';
import { Router, RouterModule } from '@angular/router';
import { faSquareMinus as faSquareMinus } from '@fortawesome/free-solid-svg-icons'
import { faSquarePlus as faSquarePlus } from '@fortawesome/free-solid-svg-icons'
import { faGamepad } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';


@Component({
  selector: 'app-games-library',
  imports: [RouterModule, FontAwesomeModule],
  templateUrl: './games-library.html',
  styleUrl: './games-library.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})

export class GamesLibrary {
  public squareMinus = faSquareMinus;
  public squarePlus = faSquarePlus;
  public gamePadIcon = faGamepad;

  private _router: Router = inject(Router);
  private _gameLibraryManager: GameLibraryManager = inject(GameLibraryManager);
  private _favoriteGames: WritableSignal<Game[]> = signal<Game[]>([]);

  constructor() {
    this._favoriteGames = this._gameLibraryManager.favoriteGames;
  }

  public get favoriteGames(): Signal<Game[]> {
    return this._favoriteGames;
  }

  public addGame(game: Game, $event: any) {
    $event.stopPropagation(); // Parem la propagació de l'esdeveniment click, això farà que no obri el game detail
    this._gameLibraryManager.addGame(game);
  }

  public removeGame(game: Game, $event: any) {
    $event.stopPropagation(); // Parem la propagació de l'esdeveniment click, això farà que no obri el game detail
    this._gameLibraryManager.removeGame(game);
  }

  public gameDetailRedirect(game: Game) {
    this._router.navigate(['/games/' + game.id]);
  }

  public getIconsOfPlatforms(game: Game) {
    return this._gameLibraryManager.getIconsOfPlatforms(game);
  }
}
