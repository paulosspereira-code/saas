import { NgModule } from '@angular/core';
import { SharedModule } from '../../shared.module';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { ModalModule } from 'ngx-bootstrap/modal';
import { MasterAreaEstablishmentRoutingModule } from './master-area-establishment-routing.module';
import { MasterAreaEstablishmentComponent } from './master-area-establishment.component';
import { MasterAreaEstablishmentFormModule } from './master-area-establishment-form/master-area-establishment-form.module';
@NgModule({
    imports: [
        SharedModule,
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        NgbModule,
        ModalModule.forRoot(),
        MasterAreaEstablishmentRoutingModule,
        MasterAreaEstablishmentFormModule
    ],
    
    declarations: [
        MasterAreaEstablishmentComponent
    ],
    exports: [
        MasterAreaEstablishmentComponent,
        FormsModule,
        ReactiveFormsModule
    ]
})
export class MasterAreaEstablishmentModule { }
