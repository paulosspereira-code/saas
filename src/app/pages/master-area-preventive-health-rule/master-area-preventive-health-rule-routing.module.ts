import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MasterAreaPreventiveHealthRuleComponent } from './master-area-preventive-health-rule.component';
import { MasterAreaPreventiveHealthRuleFormComponent } from './master-area-preventive-health-rule-form/master-area-preventive-health-rule-form.component';

const routes: Routes = [
    {
        path: '',
        component: MasterAreaPreventiveHealthRuleComponent
    },
    {
        path: ':id/:isEdit',
        component: MasterAreaPreventiveHealthRuleFormComponent
    }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class MasterAreaPreventiveHealthRuleRoutingModule { }
