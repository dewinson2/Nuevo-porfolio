import { Routes } from '@angular/router';
import { PorfolioComponent } from './porfolio/porfolio.component';

export const routes: Routes = [
    { path: '', component: PorfolioComponent },
    { path: '**', redirectTo: '' }
];
