import { ChangeDetectionStrategy, Component, inject, signal, Signal, WritableSignal } from '@angular/core';
import { HomeManager } from '../../service/home-manager';
import { Game } from '../../model/game';
import { Router, RouterModule } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faSquareMinus as faSquareMinus } from '@fortawesome/free-solid-svg-icons'
import { faSquarePlus as faSquarePlus } from '@fortawesome/free-solid-svg-icons'
import { faGamepad } from '@fortawesome/free-solid-svg-icons'
import { GamesList } from '../games-list/games-list';
@Component({
  selector: 'app-home',
  imports: [RouterModule, FontAwesomeModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {
  public static readonly SEPARATOR: string = ",";
  public  static readonly WINDOWS_VALUE: string = "PC (Windows)";
  public  static readonly BROWSER_VALUE: string = "Web Browser";

  public squareMinus = faSquareMinus;
  public squarePlus = faSquarePlus;
  public gamePadIcon = faGamepad;

  private _router: Router = inject(Router);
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

  public get windowsIcon(): any {
    return GamesList.windowsIcon;
  }

  public get chromeIcon(): any {
    return GamesList.chromeIcon;
  }
  
  public addFavoriteGame(game: Game, $event: any) {
    $event.stopPropagation(); // Parem la propagació de l'esdeveniment click, això farà que no obri el game detail
    return this._homeManager.addFavoriteGame(game);
  }

  public removeFavoriteGame(game: Game, $event: any) {
    $event.stopPropagation(); // Parem la propagació de l'esdeveniment click, això farà que no obri el game detail
    return this._homeManager.removeFavoriteGame(game);
  }

  public getIconsOfPlatforms(game: Game): any[] {
    return GamesList.getPlatformIcons(game);
  }

  public gameDetailRedirect(game: Game) {
    this._router.navigate(['/games/' + game.id]);
  }

}
