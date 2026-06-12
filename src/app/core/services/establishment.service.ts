import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { GenericHttpService } from './generic-http-service';
import { Establishment } from '../models/establishment-model';

@Injectable({ providedIn: 'root' })
export class EstablishmentService extends GenericHttpService<Establishment> {

    constructor(private http: HttpClient) {
        super(http);
    }

    getByFilter(filter: any) {
        return this.postAll('Establishment/filter', filter);
    }

    save(entity: any) {
        return this.post('Establishment/create', entity);
    }

    update(entity: any) {
        return this.http.put(`${this.getUrlApi()}Establishment/update`, entity);
    }

    deleteById(id: string) {
        return this.delete(`Establishment/delete/${id}`);
    }

    getById(id: string) {
        return this.http.get<Establishment>(`${this.getUrlApi()}Establishment/getById/${id}`);
    }

    getAllEstablishment() {
        return this.http.get<Establishment[]>(`${this.getUrlApi()}Establishment/getAll`);
    }
}
