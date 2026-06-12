import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { MasterAreaUserComponent } from './master-area-user.component';
import { MasterAreaUserFormComponent } from './master-area-user-form/master-area-user-form.component';

const routes: Routes = [
    {
        path: '',
        component: MasterAreaUserComponent
    },
    {
        path: ':id/:isEdit',
        component: MasterAreaUserFormComponent
    }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class MasterAreaUserRoutingModule { }
