import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { EstablishmentAreaComponent } from './establishment-area.component';
import { EstablishmentAreaPetComponent } from '../establishment-area-pet/establishment-area-pet.component';
import { EstablishmentAreaPetFormComponent } from '../establishment-area-pet/establishment-area-pet-form/establishment-area-pet-form.component';
import { EstablishmentAreaExaminationComponent } from '../establishment-area-examination/establishment-area-examination.component';
import { EstablishmentAreaExaminationFormComponent } from '../establishment-area-examination/establishment-area-examination-form/establishment-area-examination-form.component';
import { EstablishmentAreaExaminationPetComponent } from '../establishment-area-examination-pet/establishment-area-examination-pet.component';
import { EstablishmentAreaExaminationPetFormComponent } from '../establishment-area-examination-pet/establishment-area-examination-pet-form/establishment-area-examination-pet-form.component';

const routes: Routes = [
    {
        path: '',
        component: EstablishmentAreaComponent
    },
    {
        path: 'pets',
        component: EstablishmentAreaPetComponent
    },
    {
        path: 'pets/:id/:isEdit',
        component: EstablishmentAreaPetFormComponent
    },
    {
        path: 'examinations',
        component: EstablishmentAreaExaminationComponent
    },
    {
        path: 'examinations/:id/:isEdit',
        component: EstablishmentAreaExaminationFormComponent
    },
    {
        path: 'attendances',
        component: EstablishmentAreaExaminationPetComponent
    },
    {
        path: 'attendances/:id/:isEdit',
        component: EstablishmentAreaExaminationPetFormComponent
    }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class EstablishmentAreaRoutingModule { }
