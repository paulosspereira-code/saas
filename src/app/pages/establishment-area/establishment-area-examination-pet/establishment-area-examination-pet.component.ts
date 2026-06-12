import { Component, OnInit, TemplateRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import { EstablishmentExamination } from '../../../core/models/establishment-examination-model';
import { EstablishmentExaminationPet } from '../../../core/models/establishment-examination-pet-model';
import { Pet } from '../../../core/models/pet-model';
import { AuthenticationService } from '../../../core/services/authentication.service';
import { EstablishmentExaminationService } from '../../../core/services/establishment-examination.service';
import { EstablishmentExaminationPetService } from '../../../core/services/establishment-examination-pet.service';
import { PetService } from '../../../core/services/pet.service';

@Component({
  selector: 'app-establishment-area-examination-pet',
  templateUrl: './establishment-area-examination-pet.component.html'
})
export class EstablishmentAreaExaminationPetComponent implements OnInit {
  form: any;
  lst: EstablishmentExaminationPet[] = [];
  item: EstablishmentExaminationPet = new EstablishmentExaminationPet();
  examinations: EstablishmentExamination[] = [];
  pets: Pet[] = [];
  currentUser: any;
  page = 1;
  pageSize = 10;
  modalDelete: BsModalRef = new BsModalRef();

  constructor(
    private modalService: BsModalService,
    private toastr: ToastrService,
    private establishmentExaminationService: EstablishmentExaminationService,
    private establishmentExaminationPetService: EstablishmentExaminationPetService,
    private petService: PetService,
    private authenticationService: AuthenticationService,
    private router: Router
  ) { }

  ngOnInit() {
    this.currentUser = this.authenticationService.getCurrentUser();

    this.form = new FormGroup({
      examinationId: new FormControl(''),
      petId: new FormControl('')
    });

    this.establishmentExaminationService.getByFilter({
      establishmentId: this.currentUser?.establishmentId
    }).subscribe(result => {
      this.examinations = result;
    });

    this.petService.getByFilter({ establishmentId: this.currentUser?.establishmentId }).subscribe(result => {
      this.pets = result;
    });

    this.search();
  }

  onSubmit() {
    this.search();
  }

  search() {
    const filter: any = {};

    if (this.form.controls.examinationId.value) {
      filter.examinationId = this.form.controls.examinationId.value;
    }

    if (this.form.controls.petId.value) {
      filter.petId = this.form.controls.petId.value;
    }

    this.establishmentExaminationPetService.getByFilter(filter).subscribe(result => {
      this.lst = result;
      this.page = 1;
    });
  }

  onNew() {
    this.router.navigate(['/establishment-area/attendances/0/0']);
  }

  onEdit(item: EstablishmentExaminationPet) {
    this.router.navigate([`/establishment-area/attendances/${item.id}/1`]);
  }

  onReset() {
    this.form.reset({
      examinationId: '',
      petId: ''
    });

    this.search();
  }

  deleteById(template: TemplateRef<any>, item: EstablishmentExaminationPet) {
    this.item = item;
    this.modalDelete = this.modalService.show(template, { class: 'modal-md' });
  }

  confirmDelete() {
    if (!this.item.id) {
      return;
    }

    this.establishmentExaminationPetService.deleteById(this.item.id).subscribe(() => {
      this.lst = this.lst.filter(x => x.id !== this.item.id);
      this.closeDelete();
      this.toastr.success('Excluido com sucesso!', '');
    });
  }

  closeDelete() {
    this.modalDelete.hide();
  }
}
