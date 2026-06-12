import { Injectable } from '@angular/core';
import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, finalize } from 'rxjs/operators';
import { ToastrService } from 'ngx-toastr';
import { NgxSpinnerService } from 'ngx-spinner';
import { AuthenticationService } from '../services/authentication.service';
import { Router } from '@angular/router';

@Injectable()
export class HttpRequestInterceptor implements HttpInterceptor {
    private countSpinner: number;

    constructor(
        private authenticationService: AuthenticationService,
        private toastr: ToastrService,
        private router: Router,
        private spinner: NgxSpinnerService) {
        this.countSpinner = 0;
    }

    intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        this.countSpinner++;
        this.spinner.show();
        return next.handle(request).pipe(
            finalize(() => {
                this.countSpinner--;
                if (this.countSpinner === 0) {
                    this.spinner.hide();
                }
            }),
            catchError(err => {
                const currentUser = this.authenticationService.getCurrentUser();
                const redirectRoute = currentUser?.role === 'Master'
                    ? 'master-area-login'
                    : 'establishment-area-login';

                if (err.status === 401) {
                    this.authenticationService.logout();
                    this.toastr.warning('Sessão expirou. Efetue novamente o login!', 'Atenção!');
                    this.router.navigate([redirectRoute]);
                }

                if (err.status === 400) {
                    this.toastr.error(err.error.detail, 'Atenção!');
                }

                if (err.status === 422) {
                    this.toastr.error(err.error.detail, 'Atenção!');
                }

                if (err.status === 500) {
                    this.toastr.error('Erro inesperado!', 'Atenção!');
                }

                if (err.status === 403) {
                    this.authenticationService.logout();
                    this.router.navigate([redirectRoute]);
                }

                return throwError(err);
            }
            ));
    }
}
