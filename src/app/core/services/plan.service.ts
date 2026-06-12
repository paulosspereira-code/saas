import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { GenericHttpService } from './generic-http-service';
import { Plan } from '../../core/models/plan-model';

@Injectable({ providedIn: 'root' })

export class PlanService extends GenericHttpService<Plan> {

    constructor(private http: HttpClient) {
        super(http);
    }

    getPLanByModule(filter: any) {
      return this.postAll('subscription/getPLanByModule', filter);
    }

    getByFilter(filter: any) {
      return this.postAll('Plan/filter', filter);
    }

}
