import { Component, OnInit, TemplateRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import { AuthenticationService } from '../../../core/services/authentication.service';
import { Breed } from '../../../core/models/breed-model';
import { Pet } from '../../../core/models/pet-model';
import { BreedService } from '../../../core/services/breed.service';
import { PetService } from '../../../core/services/pet.service';

@Component({
  selector: 'app-establishment-area-pet',
  templateUrl: './establishment-area-pet.component.html'
})
export class EstablishmentAreaPetComponent implements OnInit {
  form: any;
  lst: Pet[] = [];
  item: Pet = new Pet();
  breeds: Breed[] = [];
  page = 1;
  pageSize = 10;
  modalDelete: BsModalRef = new BsModalRef();
  currentUser: any;

  constructor(
    private modalService: BsModalService,
    private toastr: ToastrService,
    private petService: PetService,
    private breedService: BreedService,
    private authenticationService: AuthenticationService,
    private router: Router
  ) { }

  ngOnInit() {
    this.currentUser = this.authenticationService.getCurrentUser();

    this.form = new FormGroup({
      breedId: new FormControl(''),
      name: new FormControl(''),
      guardian: new FormControl('')
    });

    this.breedService.getByFilter({}).subscribe(result => {
      this.breeds = result;
    });

    this.search();
  }

  onSubmit() {
    this.search();
  }

  search() {
    const establishmentId = this.getEstablishmentId();
    const filter: any = {};

    if (establishmentId) {
      filter.establishmentId = establishmentId;
    }

    if (this.form.controls.breedId.value) {
      filter.breedId = this.form.controls.breedId.value;
    }

    if (this.form.controls.name.value) {
      filter.name = this.form.controls.name.value;
    }

    if (this.form.controls.guardian.value) {
      filter.guardian = this.form.controls.guardian.value;
    }

    this.petService.getByFilter(filter).subscribe(result => {
      this.lst = result;
      this.page = 1;
    });
  }

  private getEstablishmentId() {
    return this.currentUser?.establishmentId ?? this.currentUser?.id;
  }

  onNew() {
    this.router.navigate(['/establishment-area/pets/0/0']);
  }

  onEdit(item: Pet) {
    this.router.navigate([`/establishment-area/pets/${item.id}/1`]);
  }

  onReset() {
    this.form.reset({
      breedId: '',
      name: '',
      guardian: ''
    });

    this.search();
  }

  deleteById(template: TemplateRef<any>, item: Pet) {
    this.item = item;
    this.modalDelete = this.modalService.show(template, { class: 'modal-md' });
  }

  confirmDelete() {
    if (!this.item.id) {
      return;
    }

    this.petService.deleteById(this.item.id).subscribe(() => {
      this.lst = this.lst.filter(x => x.id !== this.item.id);
      this.closeDelete();
      this.toastr.success('Excluido com sucesso!', '');
    });
  }

  closeDelete() {
    this.modalDelete.hide();
  }

  getSexDescription(sex: number | undefined) {
    if (sex === 0) {
      return 'Macho';
    }

    if (sex === 1) {
      return 'Femea';
    }

    return '';
  }
}
