import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { User } from '../../core/models/user-model';
import { UserService } from '../../core/services/user.service';

@Component({
  selector: 'app-master-area-user',
  templateUrl: './master-area-user.component.html'
})
export class MasterAreaUserComponent implements OnInit {
  form: any;
  lst: User[] = [];
  page = 1;
  pageSize = 10;
  roles = [
    { value: 0, label: 'Master' },
    { value: 1, label: 'Administrador' },
    { value: 2, label: 'Recepcionista' }
  ];

  constructor(
    private toastr: ToastrService,
    private userService: UserService,
    private router: Router
  ) { }

  ngOnInit() {
    this.form = new FormGroup({
      email: new FormControl(''),
      userName: new FormControl(''),
      role: new FormControl(''),
      active: new FormControl('')
    });

    this.search();
  }

  onSubmit() {
    this.search();
  }

  search() {
    const filter: any = {};

    if (this.form.controls.email.value) {
      filter.email = this.form.controls.email.value;
    }

    if (this.form.controls.userName.value) {
      filter.userName = this.form.controls.userName.value;
    }

    if (this.form.controls.role.value !== '' && this.form.controls.role.value !== null) {
      filter.role = Number(this.form.controls.role.value);
    }

    if (this.form.controls.active.value !== '' && this.form.controls.active.value !== null) {
      filter.active = this.form.controls.active.value === 'true';
    }

    this.userService.getByFilter(filter).subscribe(result => {
      this.lst = result;
      this.page = 1;
    });
  }

  onNew() {
    this.router.navigate(['/master-area-user/0/0']);
  }

  onEdit(item: User) {
    this.router.navigate([`/master-area-user/${item.id}/1`]);
  }

  toggleStatus(item: User) {
    if (!item.id) {
      return;
    }

    const request = item.active
      ? this.userService.deactivate(item.id)
      : this.userService.activate(item.id);

    request.subscribe(() => {
      item.active = !item.active;
      this.toastr.success(item.active ? 'Usuario ativado com sucesso!' : 'Usuario desativado com sucesso!');
    });
  }

  onReset() {
    this.form.reset({
      email: '',
      userName: '',
      role: '',
      active: ''
    });
    this.search();
  }

  getRoleDescription(role: number | undefined) {
    const selectedRole = this.roles.find(x => x.value === role);
    return selectedRole ? selectedRole.label : '';
  }
}
