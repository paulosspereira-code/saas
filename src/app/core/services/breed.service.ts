import { Injectable } from '@angular/core';
import { GenericHttpService } from './generic-http-service';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class BreedService extends GenericHttpService<any> {
  constructor(private http: HttpClient) {
    super(http);
  }

    getByFilter(filter: any) {
      return this.postAll('breed/filter', filter);
    }

}
