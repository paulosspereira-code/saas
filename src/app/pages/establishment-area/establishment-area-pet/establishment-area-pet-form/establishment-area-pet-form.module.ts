import { NgModule } from '@angular/core';
import { SharedModule } from 'src/app/shared.module';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { EstablishmentAreaPetFormComponent } from './establishment-area-pet-form.component';
import { CurrencyMaskModule } from 'ng2-currency-mask';
import { NgxMaskDirective, provideNgxMask } from 'ngx-mask';
import { BsDatepickerModule, BsDatepickerConfig } from 'ngx-bootstrap/datepicker';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

@NgModule({
    imports: [
        SharedModule,
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        BsDatepickerModule.forRoot(),
        CurrencyMaskModule,
        NgxMaskDirective,
        NgbModule,
    ],
    providers: [provideNgxMask({ /* opções de cfg */ })],
    declarations: [
        EstablishmentAreaPetFormComponent
    ],
    exports: [
        EstablishmentAreaPetFormComponent,
        FormsModule,
        ReactiveFormsModule
    ]
})
export class EstablishmentAreaPetFormModule { }
