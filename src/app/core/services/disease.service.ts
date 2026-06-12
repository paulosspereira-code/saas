import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { GenericHttpService } from './generic-http-service';
import { Disease } from '../models/disease-model';

@Injectable({ providedIn: 'root' })
export class DiseaseService extends GenericHttpService<Disease> {

    constructor(private http: HttpClient) {
        super(http);
    }

    getAllDisease() {
        return this.http.get<Disease[]>(`${this.getUrlApi()}Disease/getAll`);
    }
}
