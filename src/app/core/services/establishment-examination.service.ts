import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { GenericHttpService } from './generic-http-service';
import { EstablishmentExamination } from '../models/establishment-examination-model';

@Injectable({ providedIn: 'root' })
export class EstablishmentExaminationService extends GenericHttpService<EstablishmentExamination> {

    constructor(private http: HttpClient) {
        super(http);
    }

    getByFilter(filter: any) {
        return this.postAll('EstablishmentExamination/filter', filter);
    }

    save(entity: EstablishmentExamination) {
        return this.post('EstablishmentExamination/create', entity);
    }

    update(entity: EstablishmentExamination) {
        return this.http.put(`${this.getUrlApi()}EstablishmentExamination/update`, entity);
    }

    deleteById(id: string) {
        return this.delete(`EstablishmentExamination/delete/${id}`);
    }

    getById(id: string) {
        return this.http.get<EstablishmentExamination>(`${this.getUrlApi()}EstablishmentExamination/getById/${id}`);
    }
}
