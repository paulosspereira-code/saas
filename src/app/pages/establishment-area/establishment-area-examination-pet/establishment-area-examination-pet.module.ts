import { NgModule } from '@angular/core';
import { SharedModule } from '../../../shared.module';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { ModalModule } from 'ngx-bootstrap/modal';
import { EstablishmentAreaExaminationPetComponent } from './establishment-area-examination-pet.component';
import { EstablishmentAreaExaminationPetFormModule } from './establishment-area-examination-pet-form/establishment-area-examination-pet-form.module';

@NgModule({
    imports: [
        SharedModule,
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        NgbModule,
        ModalModule.forRoot(),
        EstablishmentAreaExaminationPetFormModule
    ],
    declarations: [
        EstablishmentAreaExaminationPetComponent
    ],
    exports: [
        EstablishmentAreaExaminationPetComponent,
        FormsModule,
        ReactiveFormsModule
    ]
})
export class EstablishmentAreaExaminationPetModule { }
