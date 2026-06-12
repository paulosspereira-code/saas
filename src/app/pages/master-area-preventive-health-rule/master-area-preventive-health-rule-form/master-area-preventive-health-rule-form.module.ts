import { NgModule } from '@angular/core';
import { SharedModule } from 'src/app/shared.module';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MasterAreaPreventiveHealthRuleFormComponent } from './master-area-preventive-health-rule-form.component';

@NgModule({
    imports: [
        SharedModule,
        CommonModule,
        FormsModule,
        ReactiveFormsModule
    ],
    declarations: [
        MasterAreaPreventiveHealthRuleFormComponent
    ],
    exports: [
        MasterAreaPreventiveHealthRuleFormComponent,
        FormsModule,
        ReactiveFormsModule
    ]
})
export class MasterAreaPreventiveHealthRuleFormModule { }
