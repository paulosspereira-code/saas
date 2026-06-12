import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthenticationService } from 'src/app/core/services/authentication.service';

@Component({
  selector: 'app-establishment-header',
  templateUrl: './establishment-header.component.html'
})
export class EstablishmentHeaderComponent implements OnInit {
  public currentUser: any;
  public loja: any;
  logo: any;
  constructor(  private authenticationService: AuthenticationService,
                private router: Router,
                private toastr: ToastrService) { }

  ngOnInit() {
    this.currentUser = this.authenticationService.getCurrentUser();
    if (!this.currentUser) {
      this.logout();
    }

  }

  logout() {
    this.authenticationService.logout();
    this.router.navigate(['index']);
  }
}
