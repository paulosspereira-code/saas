import { NgModule } from '@angular/core';
import { SharedModule } from '../../../shared.module';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgbDateParserFormatter, NgbDatepickerI18n, NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { ModalModule } from 'ngx-bootstrap/modal';
import { EstablishmentAreaPetComponent } from './establishment-area-pet.component';
import { EstablishmentAreaPetFormModule } from './establishment-area-pet-form/establishment-area-pet-form.module';
import { CustomDateAdapter, I18n } from 'src/app/core/adapters/custom-date-adapter';
import { CustomDateParserFormatter } from 'src/app/core/adapters/custom-date-parser-formatter-adapter';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';

@NgModule({
    imports: [
        SharedModule,
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        NgbModule,
        ModalModule.forRoot(),
        BsDatepickerModule.forRoot(),
        EstablishmentAreaPetFormModule
    ],
    declarations: [
        EstablishmentAreaPetComponent
    ],
    exports: [
        EstablishmentAreaPetComponent,
        FormsModule,
        ReactiveFormsModule,
    ],
            providers: [
             I18n,
             { provide: NgbDatepickerI18n, useClass: CustomDateAdapter },
             {provide: NgbDateParserFormatter, useClass: CustomDateParserFormatter}
           ]
})
export class EstablishmentAreaPetModule { }
