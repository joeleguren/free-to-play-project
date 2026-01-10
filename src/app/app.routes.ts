import { Routes } from '@angular/router';
import { GamesList } from './view/games-list/games-list';
import { GameDetail } from './view/game-detail/game-detail';
import { PageNotFound } from './view/page-not-found/page-not-found';
import { Home } from './view/home/home';
import { GamesLibrary } from './view/games-library/games-library';

export const routes: Routes = [
    { path: "home", component: Home },
    { path: "games", children: [
        { path: "", component: GamesList },
        { path : ":id", component: GameDetail }
    ]},
    { path: "library", component: GamesLibrary },
    { path: "", redirectTo: "home", pathMatch: "full" },
    { path: "**", component: PageNotFound }
];
