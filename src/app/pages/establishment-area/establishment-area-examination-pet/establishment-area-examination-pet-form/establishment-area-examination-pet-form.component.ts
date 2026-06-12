import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { EstablishmentExamination } from '../../../../core/models/establishment-examination-model';
import { EstablishmentExaminationPet } from '../../../../core/models/establishment-examination-pet-model';
import { Pet } from '../../../../core/models/pet-model';
import { AuthenticationService } from '../../../../core/services/authentication.service';
import { EstablishmentExaminationService } from '../../../../core/services/establishment-examination.service';
import { EstablishmentExaminationPetService } from '../../../../core/services/establishment-examination-pet.service';
import { PetService } from '../../../../core/services/pet.service';

@Component({
  selector: 'app-establishment-area-examination-pet-form',
  templateUrl: './establishment-area-examination-pet-form.component.html'
})
export class EstablishmentAreaExaminationPetFormComponent implements OnInit {
  form: any;
  submitted = false;
  id = '0';
  isEdit = false;
  examinations: EstablishmentExamination[] = [];
  pets: Pet[] = [];
  currentUser: any;

  constructor(
    private toastr: ToastrService,
    private router: Router,
    private route: ActivatedRoute,
    private establishmentExaminationService: EstablishmentExaminationService,
    private establishmentExaminationPetService: EstablishmentExaminationPetService,
    private petService: PetService,
    private authenticationService: AuthenticationService
  ) { }

  ngOnInit() {
    this.currentUser = this.authenticationService.getCurrentUser();

    this.form = new FormGroup({
      examinationId: new FormControl('', Validators.compose([
        Validators.required
      ])),
      petId: new FormControl('', Validators.compose([
        Validators.required
      ])),
      serviceDate: new FormControl('', Validators.compose([
        Validators.required
      ]))
    });

    this.establishmentExaminationService.getByFilter({
      establishmentId: this.currentUser?.establishmentId
    }).subscribe(result => {
      this.examinations = result;
    });

    this.petService.getByFilter({ establishmentId: this.currentUser?.establishmentId }).subscribe(result => {
      this.pets = result;
    });

    this.route.params.subscribe(params => {
      this.id = params['id'] ?? '0';
      this.isEdit = params['isEdit'] === '1';

      if (this.isEdit && this.id !== '0') {
        this.loadItem();
      }
    });
  }

  get f() { return this.form.controls; }

  loadItem() {
    this.establishmentExaminationPetService.getById(this.id).subscribe(result => {
      this.form.patchValue({
        examinationId: result.examinationId,
        petId: result.petId,
        serviceDate: this.normalizeDate(result.serviceDate)
      });
    });
  }

  onCancel() {
    this.router.navigate(['/establishment-area/attendances/']);
  }

  onSave() {
    this.submitted = true;

    if (this.form.invalid) {
      return;
    }

    const selectedExamination = this.examinations.find(
      examination => examination.examinationId === this.form.controls.examinationId.value
    );

    const entity: EstablishmentExaminationPet = {
      id: this.isEdit ? this.id : undefined,
      petId: this.form.controls.petId.value,
      petName: undefined,
      examinationId: this.form.controls.examinationId.value,
      examinationName: undefined,
      examinationValue: selectedExamination?.examinationValue,
      serviceDate: this.form.controls.serviceDate.value
    };

    const request = this.isEdit
      ? this.establishmentExaminationPetService.update(entity)
      : this.establishmentExaminationPetService.save(entity);

    request.subscribe(() => {
      this.toastr.success(this.isEdit ? 'Registro atualizado com sucesso!' : 'Registro efetuado com sucesso!');
      return this.router.navigate(['/establishment-area/attendances/']);
    });
  }

  private normalizeDate(value: string | undefined) {
    if (!value) {
      return '';
    }

    if (value.length >= 10) {
      return value.substring(0, 10);
    }

    return value;
  }
}
