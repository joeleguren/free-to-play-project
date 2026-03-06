import { ChangeDetectionStrategy, Component, computed, inject, NgModule, Signal, signal, WritableSignal } from '@angular/core';
import { GameManager } from '../../service/game-manager';
import { Game } from '../../model/game';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from "@angular/router";
import { GamesFilter } from '../../model/games-filter';
import { faSquareMinus as faSquareMinus } from '@fortawesome/free-solid-svg-icons'
import { faSquarePlus as faSquarePlus } from '@fortawesome/free-solid-svg-icons'
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'
import { faWindows } from '@fortawesome/free-brands-svg-icons';
import { faChrome } from '@fortawesome/free-brands-svg-icons';
import { faCircleExclamation } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { Home } from '../home/home';

@Component({
  selector: 'app-games-list',
  imports: [FormsModule, FontAwesomeModule],
  templateUrl: './games-list.html',
  styleUrl: './games-list.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})

export class GamesList {
  public squareMinus = faSquareMinus;
  public squarePlus = faSquarePlus;
  public magnifyingGlassIcon = faMagnifyingGlass;
  public static windowsIcon = faWindows;
  public static chromeIcon = faChrome;
  public circleExclamationIcon = faCircleExclamation;

  private _router: Router = inject(Router);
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

  // Afegim accessors get dels filtres seleccionats per l'usuari.
  public get selectedPlatform(): string { return this._gameManager.currentPlatform(); }

  public get selectedGenre(): string  { return this._gameManager.currentGenre(); }

  public get selectedSort(): string  { return this._gameManager.currentSort(); }

  // Afegim setters dels filtres seleccionats per l'usuari.
  public set selectedPlatform(value: string) {
    this._gameManager.selectPlatform(value);
  }

  public set selectedGenre(value: string) {
    this._gameManager.selectGenre(value);
  }

  public set selectedSort(value: string) {
    this._gameManager.selectSortingCriteria(value);
  }

  // Avisar al service per carregar una nova pàgina.  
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

  public addFavoriteGame(game: Game, $event: any) {
    $event.stopPropagation(); // Parem la propagació de l'esdeveniment click, això farà que no obri el game detail
    return this._gameManager.addFavoriteGame(game);
  }

  public removeFavoriteGame(game: Game, $event: any) {
    $event.stopPropagation(); // Parem la propagació de l'esdeveniment click, això farà que no obri el game detail
    return this._gameManager.removeFavoriteGame(game);
  }  

  public getIconsOfPlatforms(game: Game): any[] {
    return GamesList.getPlatformIcons(game);
  }

  /**
   * Retorna un array de les icones de les plataformes del joc
   * @param game El joc a comprovar les plataformes
   * @returns Un array amb les icones corresponents a les plataformes on està disponible el joc
   */
  public static getPlatformIcons(game: Game): any[] {
    let icons: any[] = [];

    let platforms = game.platform.split(Home.SEPARATOR);

    for (let index = 0; index < platforms.length; index++) {
      if (platforms[index].trim() == Home.BROWSER_VALUE) {
        icons.push(GamesList.chromeIcon);
      } else {
        icons.push(GamesList.windowsIcon);
      }
    }

    return icons;
  }

  public gameDetailRedirect(game: Game) {
    this._router.navigate(['/games/' + game.id]);
  }
}
