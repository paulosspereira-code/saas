import { NgModule } from '@angular/core';
import { SharedModule } from 'src/app/shared.module';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { EstablishmentAreaExaminationFormComponent } from './establishment-area-examination-form.component';
import { CurrencyMaskModule } from 'ng2-currency-mask';

@NgModule({
    imports: [
        SharedModule,
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        CurrencyMaskModule,
    ],
    declarations: [
        EstablishmentAreaExaminationFormComponent
    ],
    exports: [
        EstablishmentAreaExaminationFormComponent,
        FormsModule,
        ReactiveFormsModule
    ]
})
export class EstablishmentAreaExaminationFormModule { }
