import { NgModule } from '@angular/core';
import { SharedModule } from '../../shared.module';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { MasterAreaUserRoutingModule } from './master-area-user-routing.module';
import { MasterAreaUserComponent } from './master-area-user.component';
import { MasterAreaUserFormModule } from './master-area-user-form/master-area-user-form.module';

@NgModule({
    imports: [
        SharedModule,
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        NgbModule,
        MasterAreaUserRoutingModule,
        MasterAreaUserFormModule
    ],
    declarations: [
        MasterAreaUserComponent
    ],
    exports: [
        MasterAreaUserComponent,
        FormsModule,
        ReactiveFormsModule
    ]
})
export class MasterAreaUserModule { }
