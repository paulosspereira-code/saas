import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { MasterAreaEstablishmentComponent } from './master-area-establishment.component';
import { MasterAreaEstablishmentFormComponent } from './master-area-establishment-form/master-area-establishment-form.component';

const routes: Routes = [
    {
        path: '',
        component: MasterAreaEstablishmentComponent
    },
    {
        path: ':id/:isEdit',
        component: MasterAreaEstablishmentFormComponent
    }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class MasterAreaEstablishmentRoutingModule { }
