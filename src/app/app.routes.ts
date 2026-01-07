import { Routes } from '@angular/router';
import { Main } from './pages/main/main';
import { Error } from './pages/error/error';
import { About } from './pages/about/about';
import { Jobs } from './pages/jobs/jobs';
import { Services } from './pages/services/services';
export const routes: Routes = [
    {path: "", component:Main},
    {path:"about", component:About},
    {path:"careers", component:Jobs},
    {path:"services", component:Services},
    {path:"**", component:Error}
];
