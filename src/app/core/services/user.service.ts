import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { GenericHttpService } from './generic-http-service';
import { User } from '../models/user-model';

@Injectable({ providedIn: 'root' })
export class UserService extends GenericHttpService<User> {

    constructor(private http: HttpClient) {
        super(http);
    }

    getByFilter(filter: any) {
        return this.postAll('Users/filter', filter);
    }

    save(entity: any) {
        return this.post('Users/create', entity);
    }

    update(entity: any) {
        return this.http.put(`${this.getUrlApi()}Users/update`, entity);
    }

    activate(id: string) {
        return this.http.put(`${this.getUrlApi()}Users/activate/${id}`, {});
    }

    deactivate(id: string) {
        return this.http.put(`${this.getUrlApi()}Users/deactivate/${id}`, {});
    }

    getById(id: string) {
        return this.http.get<User>(`${this.getUrlApi()}Users/getById/${id}`);
    }
}
