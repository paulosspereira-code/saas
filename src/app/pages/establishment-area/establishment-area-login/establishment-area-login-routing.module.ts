import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { EstablishmentAreaLoginComponent } from './establishment-area-login.component';

const routes: Routes = [
    {
        path: '',
        component: EstablishmentAreaLoginComponent
    },
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class EstablishmentAreaLoginRoutingModule { }
