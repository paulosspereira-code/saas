import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { GenericHttpService } from './generic-http-service';
import { Examination } from '../models/examination-model';

@Injectable({ providedIn: 'root' })
export class ExaminationService extends GenericHttpService<Examination> {

    constructor(private http: HttpClient) {
        super(http);
    }

    getAllExamination() {
        return this.http.get<Examination[]>(`${this.getUrlApi()}Examination/getAll`);
    }
}
