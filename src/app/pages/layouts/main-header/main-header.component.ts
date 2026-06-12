import { Component, OnInit, } from '@angular/core';
import { Router } from '@angular/router';
@Component({
  selector: 'app-main-header',
  templateUrl: './main-header.component.html'
})
export class MainHeaderComponent implements OnInit {

  public currentUser: any;

  constructor(
    private router: Router,
  ) { }

ngOnInit() {

  if (this.currentUser) {
    if (this.currentUser.role !== 'Cliente') {
      
    }
  }
}

}
