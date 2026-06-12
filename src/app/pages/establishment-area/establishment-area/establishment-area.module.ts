import { NgModule } from '@angular/core';
import { EstablishmentAreaComponent } from './establishment-area.component';
import { EstablishmentAreaRoutingModule} from './establishment-area-routing.module';
import { CommonModule } from '@angular/common';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { SharedModule } from 'src/app/shared.module';
import { EstablishmentAreaPetModule } from '../establishment-area-pet/establishment-area-pet.module';
import { EstablishmentAreaExaminationModule } from '../establishment-area-examination/establishment-area-examination.module';
import { EstablishmentAreaExaminationPetModule } from '../establishment-area-examination-pet/establishment-area-examination-pet.module';


@NgModule({
    imports: [
        SharedModule,
        CommonModule,
        EstablishmentAreaRoutingModule,
        NgbModule,
        EstablishmentAreaPetModule,
        EstablishmentAreaExaminationModule,
        EstablishmentAreaExaminationPetModule
      ],
    declarations: [
        EstablishmentAreaComponent
    ],
    exports: [ EstablishmentAreaComponent ]
})
export class EstablishmentAreaModule { }
