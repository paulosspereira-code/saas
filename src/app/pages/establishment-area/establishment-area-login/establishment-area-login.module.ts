import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { EstablishmentAreaLoginRoutingModule } from './establishment-area-login-routing.module';
import { EstablishmentAreaLoginComponent } from './establishment-area-login.component';

@NgModule({
    imports: [
        CommonModule,
        EstablishmentAreaLoginRoutingModule,
        FormsModule,
        ReactiveFormsModule,
    ],
    declarations: [
        EstablishmentAreaLoginComponent
    ],
    exports: [EstablishmentAreaLoginComponent]
})
export class EstablishmentAreaLoginModule { }
