import { Component, OnInit, Renderer2 } from '@angular/core';
import { FormGroup, Validators, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { LoginUser } from 'src/app/core/models/login-user-model';
import { AuthenticationService } from 'src/app/core/services/authentication.service';

@Component({
    selector: 'app-master-area-login',
    templateUrl: './master-area-login.component.html',
})

export class MasterAreaLoginComponent implements OnInit {
    form: any;
    formCode: any;
    public submitted = false;
    public submittedEmail = false;
    public loginUser: LoginUser = new LoginUser();
    public currentUser: any;
    hascode = false;
    constructor(
        private router: Router,
        private authenticationService: AuthenticationService,
        private toastr: ToastrService,
        private renderer: Renderer2) {
    }

    ngOnInit() {
        this.currentUser = this.authenticationService.getCurrentUser();
        if (this.currentUser) {
            if (this.currentUser.role == "Master") {
                this.router.navigate(['master-area']);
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
    get fc() { return this.formCode.controls; }


    onReceiveCode(){
      this.submitted = true;
      if (this.form.invalid) {
          return;
      }
      this.loginUser.email = this.form.controls.email.value;
      this.authenticationService.createCode(this.loginUser)
      .subscribe((result) => {
          this.authenticationService.clearUser();
          this.authenticationService.addCurrenUser(this.loginUser);
          this.toastr.success("Código gerado com sucesso","Ok")
          this.hascode = true;
      });

    }   
    goCode() {
      this.hascode = true;
  } 

  loginByCode() {
    let loginUserCode = new LoginUser();
    loginUserCode.email = this.authenticationService.getCurrentUser().email;
    loginUserCode.code = this.formCode.controls.code.value;
    this.authenticationService.loginByCodeMaster(loginUserCode)
    .subscribe(result => {
        this.authenticationService.clearUser();
        this.authenticationService.addCurrenUser(result);
        return this.router.navigate(['/master-area']);
    });
}

onKeyUp(x: any) {
  if (this.formCode.controls.code.value.length === 4) {
    this.loginByCode();
  }

}

}

