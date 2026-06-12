import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { GenericHttpService } from './generic-http-service';
import { EstablishmentExaminationPet } from '../models/establishment-examination-pet-model';

@Injectable({ providedIn: 'root' })
export class EstablishmentExaminationPetService extends GenericHttpService<EstablishmentExaminationPet> {

    constructor(private http: HttpClient) {
        super(http);
    }

    getByFilter(filter: any) {
        return this.postAll('EstablishmentExaminationPet/filter', filter);
    }

    save(entity: EstablishmentExaminationPet) {
        return this.post('EstablishmentExaminationPet/create', entity);
    }

    update(entity: EstablishmentExaminationPet) {
        return this.http.put(`${this.getUrlApi()}EstablishmentExaminationPet/update`, entity);
    }

    deleteById(id: string) {
        return this.delete(`EstablishmentExaminationPet/delete/${id}`);
    }

    getById(id: string) {
        return this.http.get<EstablishmentExaminationPet>(`${this.getUrlApi()}EstablishmentExaminationPet/getById/${id}`);
    }
}
