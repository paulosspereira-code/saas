import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { GenericHttpService } from './generic-http-service';
import { Pet } from '../models/pet-model';

@Injectable({ providedIn: 'root' })
export class PetService extends GenericHttpService<Pet> {

    constructor(private http: HttpClient) {
        super(http);
    }

    getByFilter(filter: any) {
        return this.postAll('Pet/filter', filter);
    }

    save(entity: any) {
        return this.post('Pet/create', entity);
    }

    update(entity: any) {
        return this.http.put(`${this.getUrlApi()}Pet/update`, entity);
    }

    deleteById(id: string) {
        return this.delete(`Pet/delete/${id}`);
    }

    getById(id: string) {
        return this.http.get<Pet>(`${this.getUrlApi()}Pet/getById/${id}`);
    }

    getAllPet() {
        return this.http.get<Pet[]>(`${this.getUrlApi()}Pet/getAll`);
    }
}
