import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { GenericHttpService } from './generic-http-service';

@Injectable({ providedIn: 'root' })
export class AuthenticationService extends GenericHttpService<any> {
    protected baseUrl = `${environment.urlApi}`;
    protected baseSite = `${environment.urlApi}`;

    constructor(private http: HttpClient) {
        super(http);
    }

logout() {
  localStorage.removeItem('rede_user');
}

addCurrenUser(user: any) {
  localStorage.setItem('rede_user', JSON.stringify(user));
}

clearUser() {
  localStorage.removeItem('rede_user');
}

getCurrentUser() {
  const user = localStorage.getItem('rede_user');
  return user ? JSON.parse(user) : null;
}

    loginByCodeMaster(user: any) {
        return this.postAll('users/loginByCodeMaster', user);
    }

    createCode(user: any) {
      return this.post('users/createCode', user);
    }

    loginByCodeEstablishment(user: any) {
        return this.postAll('users/loginByCodeEstablishment', user);
    }

    createCodeEstablishment(user: any) {
      return this.post('users/createCodeEstablishment', user);
    }
}
