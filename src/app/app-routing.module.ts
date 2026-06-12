import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MainModule } from './pages/main/main.module';
import { MainLayoutComponent } from './pages/layouts/main-layout/main-layout.component';
import { MasterLayoutComponent } from './pages/layouts/master-layout/master-layout.component';
import { AuthGuard } from './core/guard/auth.guard';
import { MasterAreaModule } from './pages/master-area/master-area.module';
import { MasterAreaEstablishmentModule } from './pages/master-area-establishment/master-area-establishment.module';
import { MasterAreaLoginModule } from './pages/master-area-login/master-area-login.module';
import { MasterAreaSubscriptionModule } from './pages/master-area-subscription/master-area-subscription.module';
import { MasterAreaUserModule } from './pages/master-area-user/master-area-user.module';
import { MasterAreaPreventiveHealthRuleModule } from './pages/master-area-preventive-health-rule/master-area-preventive-health-rule.module';
import { EstablishmentLayoutComponent } from './pages/layouts/establishment-layout/establishment-layout.component';
import { EstablishmentAreaModule } from './pages/establishment-area/establishment-area/establishment-area.module';
import { EstablishmentAreaLoginModule } from './pages/establishment-area/establishment-area-login/establishment-area-login.module';
import { EstablishmentAreaPetModule } from './pages/establishment-area/establishment-area-pet/establishment-area-pet.module';
import { EstablishmentAreaExaminationModule } from './pages/establishment-area/establishment-area-examination/establishment-area-examination.module';
import { EstablishmentAreaExaminationPetModule } from './pages/establishment-area/establishment-area-examination-pet/establishment-area-examination-pet.module';

const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      { path: '', redirectTo: 'index', pathMatch: 'full' },
      { path: 'index', loadChildren: () => MainModule },
      { path: 'master-area-login', loadChildren: () => MasterAreaLoginModule },
      { path: 'establishment-area-login', loadChildren: () => EstablishmentAreaLoginModule },
    ]
  },
  {
    path: '',
    component: MasterLayoutComponent,
    children: [
      { path: 'master-area', loadChildren: () => MasterAreaModule },
      { path: 'master-area-establishment', loadChildren: () => MasterAreaEstablishmentModule },
      { path: 'master-area-subscription', loadChildren: () => MasterAreaSubscriptionModule },
      { path: 'master-area-preventive-health-rule', loadChildren: () => MasterAreaPreventiveHealthRuleModule },
      { path: 'master-area-user', loadChildren: () => MasterAreaUserModule },
    ],
    canActivate: [AuthGuard],
    data: { expectedRole: ['Master'] }
  },
  {
    path: '',
    component: EstablishmentLayoutComponent,
    children: [
      { path: 'establishment-area', loadChildren: () => EstablishmentAreaModule },
      { path: 'establishment-area-pet', loadChildren: () => EstablishmentAreaPetModule },
      { path: 'establishment-area-examination', loadChildren: () => EstablishmentAreaExaminationModule },
      { path: 'establishment-area-examination-pet', loadChildren: () => EstablishmentAreaExaminationPetModule },
    ],
    canActivate: [AuthGuard],
    data: { expectedRole: ['Administrador', 'Recepcionista'] }
  },


];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
