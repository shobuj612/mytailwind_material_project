import { Routes } from '@angular/router';
import { Test1 } from './test1/test1';
import { Test2 } from './test2/test2';
import { Test3 } from './test3/test3';
import { Home } from './home/home';

export const routes: Routes = [
    {path:'',component:Home},
    {path:'t1',component:Test1},
    {path:'t2',component:Test2},
    {path:'t3',component:Test3}
];
