import { Component, inject, signal, Signal, WritableSignal } from '@angular/core';
import { HomeManager } from '../../service/home-manager';
import { Game } from '../../model/game';
import { RouterModule } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faSquareMinus as faSquareMinus } from '@fortawesome/free-solid-svg-icons'
import { faSquarePlus as faSquarePlus } from '@fortawesome/free-solid-svg-icons'
import { faWindows } from '@fortawesome/free-brands-svg-icons';
import { faChrome } from '@fortawesome/free-brands-svg-icons';
import { faGamepad } from '@fortawesome/free-solid-svg-icons'
@Component({
  selector: 'app-home',
  imports: [RouterModule, FontAwesomeModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private readonly SEPARATOR: string = ";";
  private readonly WINDOWS_VALUE: string = "PC (Windows)";
  private readonly BROWSER_VALUE: string = "Web Browser";

  public squareMinus = faSquareMinus;
  public squarePlus = faSquarePlus;
  public windowsIcon = faWindows;
  public chromeIcon = faChrome;
  public gamePadIcon = faGamepad;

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

  public getPlatformIcons(game: Game): any[] {
    let icons: any[] = [];

    let platforms = game.platform.split(this.SEPARATOR);

    for (let index = 0; index < platforms.length; index++) {
      if (platforms[index] == this.WINDOWS_VALUE) {
        icons.push(this.windowsIcon);
      } else {
        icons.push(this.chromeIcon);
      }
    }

    return icons;
  }

}
