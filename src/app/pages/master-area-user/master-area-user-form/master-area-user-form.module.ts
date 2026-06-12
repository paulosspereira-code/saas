import { NgModule } from '@angular/core';
import { SharedModule } from 'src/app/shared.module';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MasterAreaUserFormComponent } from './master-area-user-form.component';

@NgModule({
    imports: [
        SharedModule,
        CommonModule,
        FormsModule,
        ReactiveFormsModule
    ],
    declarations: [
        MasterAreaUserFormComponent
    ],
    exports: [
        MasterAreaUserFormComponent,
        FormsModule,
        ReactiveFormsModule
    ]
})
export class MasterAreaUserFormModule { }
