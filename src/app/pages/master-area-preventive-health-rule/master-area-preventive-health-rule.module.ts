import { NgModule } from '@angular/core';
import { SharedModule } from '../../shared.module';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { ModalModule } from 'ngx-bootstrap/modal';
import { MasterAreaPreventiveHealthRuleRoutingModule } from './master-area-preventive-health-rule-routing.module';
import { MasterAreaPreventiveHealthRuleComponent } from './master-area-preventive-health-rule.component';
import { MasterAreaPreventiveHealthRuleFormModule } from './master-area-preventive-health-rule-form/master-area-preventive-health-rule-form.module';

@NgModule({
    imports: [
        SharedModule,
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        NgbModule,
        ModalModule.forRoot(),
        MasterAreaPreventiveHealthRuleRoutingModule,
        MasterAreaPreventiveHealthRuleFormModule
    ],
    declarations: [
        MasterAreaPreventiveHealthRuleComponent
    ],
    exports: [
        MasterAreaPreventiveHealthRuleComponent,
        FormsModule,
        ReactiveFormsModule
    ]
})
export class MasterAreaPreventiveHealthRuleModule { }
