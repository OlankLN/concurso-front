import { Routes } from '@angular/router';
import { Login } from './auth/login/login';
import { Register } from './auth/register/register';
import { ListaCargos } from './cargos/lista-cargos/lista-cargos';
import { IniciarSimulado } from './simulado/iniciar-simulado/iniciar-simulado';
import { TelaSimulado } from './simulado/tela-simulado/tela-simulado';
import { MeusSimulados } from './desempenho/meus-simulados/meus-simulados';
import { CadastroQuestao } from './questoes/cadastro-questao/cadastro-questao';
import { authGuard, masterGuard } from './guards/auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'cargos', component: ListaCargos, canActivate: [authGuard] },
  {
    path: 'simulado/iniciar/:cargoId',
    component: IniciarSimulado,
    canActivate: [authGuard],
  },
  { path: 'simulado/:id', component: TelaSimulado, canActivate: [authGuard] },
  { path: 'desempenho', component: MeusSimulados, canActivate: [authGuard] },
  {
    path: 'questoes/cadastro',
    component: CadastroQuestao,
    canActivate: [authGuard, masterGuard],
  },
  { path: '**', redirectTo: '/login' },
];
