import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { MasterAreaSubscriptionComponent } from './master-area-subscription.component';
import { MasterAreaSubscriptionFormComponent } from './master-area-subscription-form/master-area-subscription-form.component';

const routes: Routes = [
    {
        path: '',
        component: MasterAreaSubscriptionComponent
    },
    {
        path: ':id/:isEdit',
        component: MasterAreaSubscriptionFormComponent
    },
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class MasterAreaSubscriptionRoutingModule { }
