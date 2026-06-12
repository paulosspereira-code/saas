import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Establishment } from '../../../core/models/establishment-model';
import { EstablishmentService } from '../../../core/services/establishment.service';
import { User } from '../../../core/models/user-model';
import { UserService } from '../../../core/services/user.service';

@Component({
  selector: 'app-master-area-user-form',
  templateUrl: './master-area-user-form.component.html'
})
export class MasterAreaUserFormComponent implements OnInit {

  form: any;
  submitted = false;
  id = '0';
  isEdit = false;
  establishments: Establishment[] = [];
  roles = [
    { value: 0, label: 'Master' },
    { value: 1, label: 'Administrador' },
    { value: 2, label: 'Recepcionista' }
  ];

  constructor(
    private toastr: ToastrService,
    private router: Router,
    private route: ActivatedRoute,
    private establishmentService: EstablishmentService,
    private userService: UserService
  ) { }

  ngOnInit() {
    this.form = new FormGroup({
      email: new FormControl('', Validators.compose([
        Validators.required,
        Validators.email
      ])),
      userName: new FormControl('', Validators.compose([
        Validators.required,
        Validators.maxLength(150)
      ])),
      establishmentId: new FormControl('', Validators.compose([
        Validators.required
      ])),
      role: new FormControl('', Validators.compose([
        Validators.required
      ]))
    });

    this.establishmentService.getAllEstablishment().subscribe(result => {
      this.establishments = result;
    });

    this.route.params.subscribe(params => {
      this.id = params['id'] ?? '0';
      this.isEdit = params['isEdit'] === '1';

      if (this.isEdit && this.id !== '0') {
        this.loadUser();
      }
    });
  }

  get f() { return this.form.controls; }

  loadUser() {
    this.userService.getById(this.id).subscribe(result => {
      this.form.patchValue({
        email: result.email,
        userName: result.userName,
        establishmentId: result.establishmentId,
        role: result.role
      });
    });
  }

  onCancel() {
    this.router.navigate(['/master-area-user']);
  }

  onSave() {
    this.submitted = true;

    if (this.form.invalid) {
      return;
    }

    const user: User = {
      id: this.isEdit ? this.id : undefined,
      establishmentId: this.form.controls.establishmentId.value,
      email: this.form.controls.email.value,
      userName: this.form.controls.userName.value,
      role: Number(this.form.controls.role.value),
      active: undefined
    };

    const request = this.isEdit
      ? this.userService.update(user)
      : this.userService.save(user);

    request.subscribe(() => {
      this.toastr.success(this.isEdit ? 'Registro atualizado com sucesso!' : 'Registro efetuado com sucesso!');
      return this.router.navigate(['/master-area-user']);
    });
  }
}
