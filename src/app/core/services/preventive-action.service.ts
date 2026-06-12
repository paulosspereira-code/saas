import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { GenericHttpService } from './generic-http-service';
import { PreventiveAction } from '../models/preventive-action-model';

@Injectable({ providedIn: 'root' })
export class PreventiveActionService extends GenericHttpService<PreventiveAction> {

    constructor(private http: HttpClient) {
        super(http);
    }

    getAllPreventiveAction() {
        return this.http.get<PreventiveAction[]>(`${this.getUrlApi()}PreventiveAction/getAll`);
    }
}
