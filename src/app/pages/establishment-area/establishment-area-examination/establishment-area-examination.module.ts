import { NgModule } from '@angular/core';
import { SharedModule } from '../../../shared.module';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { ModalModule } from 'ngx-bootstrap/modal';
import { EstablishmentAreaExaminationComponent } from './establishment-area-examination.component';
import { EstablishmentAreaExaminationFormModule } from './establishment-area-examination-form/establishment-area-examination-form.module';

@NgModule({
    imports: [
        SharedModule,
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        NgbModule,
        ModalModule.forRoot(),
        EstablishmentAreaExaminationFormModule
    ],
    declarations: [
        EstablishmentAreaExaminationComponent
    ],
    exports: [
        EstablishmentAreaExaminationComponent,
        FormsModule,
        ReactiveFormsModule
    ]
})
export class EstablishmentAreaExaminationModule { }
