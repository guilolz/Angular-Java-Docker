import { Routes } from '@angular/router';
import { Lista } from './component/lista-de-tarefas/lista-de-tarefas';
import { Home } from './component/home/home';

export const routes: Routes = [
   {
    path:'',
    component: Home
  },

  {
    path:'home',
    component: Home
  },

  {
    path:'lista',
    component: Lista
  }

];
