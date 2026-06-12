import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { GenericHttpService } from './generic-http-service';
import { Insight } from '../models/insight-model';
import { InsightSearchFilter } from '../models/insight-search-filter-model';
import { Dashboard } from '../models/dashboard-model';

@Injectable({ providedIn: 'root' })
export class InsightService extends GenericHttpService<Insight> {
  constructor(private readonly http: HttpClient) {
    super(http);
  }

  searchByBreedAndAge(filter: InsightSearchFilter): Observable<Insight[]> {
    return this.postAll('insight/filter', filter);
  }

  getByEstablishment() {
    return this.http.get<Dashboard>(`${this.getUrlApi()}insight/getByEstablishment`);
}
}

