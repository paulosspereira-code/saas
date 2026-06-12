import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { GenericHttpService } from './generic-http-service';
import { PreventiveHealthRule } from '../models/preventive-health-rule-model';

@Injectable({ providedIn: 'root' })
export class PreventiveHealthRuleService extends GenericHttpService<PreventiveHealthRule> {

    constructor(private http: HttpClient) {
        super(http);
    }

    getByFilter(filter: any) {
        return this.postAll('PreventiveHealthRule/filter', filter);
    }

    save(entity: any) {
        return this.post('PreventiveHealthRule/create', entity);
    }

    update(entity: any) {
        return this.http.put(`${this.getUrlApi()}PreventiveHealthRule/update`, entity);
    }

    deleteById(id: string) {
        return this.http.delete(`${this.getUrlApi()}PreventiveHealthRule/delete/${id}`);
    }

    activate(id: string) {
        return this.http.put(`${this.getUrlApi()}PreventiveHealthRule/activate/${id}`, {});
    }

    deactivate(id: string) {
        return this.http.put(`${this.getUrlApi()}PreventiveHealthRule/deactivate/${id}`, {});
    }

    getById(id: string) {
        return this.http.get<PreventiveHealthRule>(`${this.getUrlApi()}PreventiveHealthRule/getById/${id}`);
    }
}
