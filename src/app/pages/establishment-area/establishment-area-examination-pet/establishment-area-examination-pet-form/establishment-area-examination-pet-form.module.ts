import { NgModule } from '@angular/core';
import { SharedModule } from 'src/app/shared.module';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { EstablishmentAreaExaminationPetFormComponent } from './establishment-area-examination-pet-form.component';

@NgModule({
    imports: [
        SharedModule,
        CommonModule,
        FormsModule,
        ReactiveFormsModule
    ],
    declarations: [
        EstablishmentAreaExaminationPetFormComponent
    ],
    exports: [
        EstablishmentAreaExaminationPetFormComponent,
        FormsModule,
        ReactiveFormsModule
    ]
})
export class EstablishmentAreaExaminationPetFormModule { }
