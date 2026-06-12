import { Component, OnInit, TemplateRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import { Establishment } from '../../core/models/establishment-model';
import { EstablishmentService } from '../../core/services/establishment.service';

@Component({
  selector: 'app-master-area-establishment',
  templateUrl: './master-area-establishment.component.html'
})
export class MasterAreaEstablishmentComponent implements OnInit {
  form: any;
  lst: Establishment[] = [];
  establishment: Establishment = new Establishment();
  page = 1;
  pageSize = 10;
  modalDelete: BsModalRef = new BsModalRef();
  typeCompanies = [
    { value: 0, label: 'Clinica Veterinaria' },
    { value: 1, label: 'Plano de Saude' }
  ];

  constructor(
    private modalService: BsModalService,
    private toastr: ToastrService,
    private establishmentService: EstablishmentService,
    private router: Router
  ) { }

  ngOnInit() {
    this.form = new FormGroup({
      name: new FormControl(''),
      email: new FormControl(''),
      contactName: new FormControl(''),
      cnpj: new FormControl(''),
      typeCompany: new FormControl(''),
      active: new FormControl('')
    });

    this.search();
  }

  onSubmit() {
    this.search();
  }

  search() {
    const filter: any = {};

    if (this.form.controls.name.value) {
      filter.name = this.form.controls.name.value;
    }

    if (this.form.controls.email.value) {
      filter.email = this.form.controls.email.value;
    }

    if (this.form.controls.contactName.value) {
      filter.contactName = this.form.controls.contactName.value;
    }

    if (this.form.controls.cnpj.value) {
      filter.cnpj = this.form.controls.cnpj.value;
    }

    if (this.form.controls.typeCompany.value !== '' && this.form.controls.typeCompany.value !== null) {
      filter.typeCompany = Number(this.form.controls.typeCompany.value);
    }

    if (this.form.controls.active.value !== '' && this.form.controls.active.value !== null) {
      filter.active = this.form.controls.active.value === 'true';
    }

    this.establishmentService.getByFilter(filter).subscribe(result => {
      this.lst = result;
      this.page = 1;
    });
  }

  onNew() {
    this.router.navigate(['/master-area-establishment/0/0']);
  }

  onEdit(item: Establishment) {
    this.router.navigate([`/master-area-establishment/${item.id}/1`]);
  }

  onReset() {
    this.form.reset({
      name: '',
      email: '',
      contactName: '',
      cnpj: '',
      typeCompany: '',
      active: ''
    });

    this.search();
  }

  deleteById(template: TemplateRef<any>, item: Establishment) {
    this.establishment = item;
    this.modalDelete = this.modalService.show(template, { class: 'modal-md' });
  }

  confirmDelete() {
    if (!this.establishment.id) {
      return;
    }

    this.establishmentService.deleteById(this.establishment.id).subscribe(() => {
      this.lst = this.lst.filter(x => x.id !== this.establishment.id);
      this.closeDelete();
      this.toastr.success('Excluido com sucesso!', '');
    });
  }

  closeDelete() {
    this.modalDelete.hide();
  }

  getTypeCompanyDescription(typeCompany: number | undefined) {
    const selectedType = this.typeCompanies.find(x => x.value === typeCompany);
    return selectedType ? selectedType.label : '';
  }
}
