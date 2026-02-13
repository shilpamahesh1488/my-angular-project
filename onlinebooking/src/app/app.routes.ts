import { Routes } from '@angular/router';

export const routes: Routes = [ 
    {path:'mobiles', loadComponent: () => import('./mobiles/mobiles').then(m=>m.Mobiles)}
];
