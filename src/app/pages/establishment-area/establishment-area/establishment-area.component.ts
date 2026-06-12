import { Component, OnInit } from '@angular/core';
import { InsightService } from 'src/app/core/services/insight.service';

@Component({
    selector: 'app-establishment-area',
    templateUrl: './establishment-area.component.html'
})

export class EstablishmentAreaComponent implements OnInit {

    constructor(    
        private insightService: InsightService ) {
    }

    ngOnInit() {

}

onSubmit() {
    this.insightService.getByEstablishment().subscribe(result => {
        console.log(result);
      });
}

}

