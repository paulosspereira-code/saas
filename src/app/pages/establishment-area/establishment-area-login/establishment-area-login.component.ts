import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { LoginUser } from 'src/app/core/models/login-user-model';
import { AuthenticationService } from 'src/app/core/services/authentication.service';

@Component({
    selector: 'app-establishment-area-login',
    templateUrl: './establishment-area-login.component.html',
})
export class EstablishmentAreaLoginComponent implements OnInit {
    form: any;
    formCode: any;
    public submitted = false;
    public loginUser: LoginUser = new LoginUser();
    public currentUser: any;
    hascode = false;

    constructor(
        private router: Router,
        private authenticationService: AuthenticationService,
        private toastr: ToastrService,
    ) {
    }

    ngOnInit() {
        this.currentUser = this.authenticationService.getCurrentUser();

        if (this.currentUser) {
            if (this.isEstablishmentUser(this.currentUser.role)) {
                this.router.navigate(['establishment-area']);
                return;
            }

            if (this.currentUser.role === 'Master') {
                this.router.navigate(['master-area']);
                return;
            }
        }

        const code = new FormControl('', Validators.compose([
            Validators.required,
        ]));

        const email = new FormControl('', Validators.compose([
            Validators.required,
        ]));

        this.form = new FormGroup({
            email: email,
        });

        this.formCode = new FormGroup({
            code: code,
        });
    }

    get f() { return this.form.controls; }

    onReceiveCode() {
        this.submitted = true;
        if (this.form.invalid) {
            return;
        }

        this.loginUser.email = this.form.controls.email.value;
        this.authenticationService.createCodeEstablishment(this.loginUser)
            .subscribe(() => {
                this.authenticationService.clearUser();
                this.authenticationService.addCurrenUser(this.loginUser);
                this.toastr.success('Código gerado com sucesso', 'Ok');
                this.hascode = true;
            });
    }

    goCode() {
        this.hascode = true;
    }

    loginByCode() {
        const currentUser = this.authenticationService.getCurrentUser();
        if (!currentUser?.email) {
            return;
        }

        const loginUserCode = new LoginUser();
        loginUserCode.email = currentUser.email;
        loginUserCode.code = this.formCode.controls.code.value;

        this.authenticationService.loginByCodeEstablishment(loginUserCode)
            .subscribe(result => {
                this.authenticationService.clearUser();
                this.authenticationService.addCurrenUser(result);
                return this.router.navigate(['/establishment-area']);
            });
    }

    onKeyUp() {
        if (this.formCode.controls.code.value.length === 4) {
            this.loginByCode();
        }
    }

    private isEstablishmentUser(role: string | undefined) {
        return role === 'Administrador' || role === 'Recepcionista' || role === 'Adm';
    }
}
