import { NgModule } from '@angular/core';
import { SharedModule } from 'src/app/shared.module';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MasterAreaEstablishmentFormComponent } from './master-area-establishment-form.component';
import { NgxMaskDirective, provideNgxMask } from 'ngx-mask';

@NgModule({
    imports: [
        SharedModule,
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        NgxMaskDirective,
    ],
    declarations: [
        MasterAreaEstablishmentFormComponent
    ],
    providers: [provideNgxMask({ /* opções de cfg */ })],
    exports: [
        MasterAreaEstablishmentFormComponent,
        FormsModule,
        ReactiveFormsModule
    ]
})
export class MasterAreaEstablishmentFormModule { }
