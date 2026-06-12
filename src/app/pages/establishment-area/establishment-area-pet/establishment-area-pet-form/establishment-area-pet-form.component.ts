import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Breed } from '../../../../core/models/breed-model';
import { Pet } from '../../../../core/models/pet-model';
import { AuthenticationService } from '../../../../core/services/authentication.service';
import { BreedService } from '../../../../core/services/breed.service';
import { PetService } from '../../../../core/services/pet.service';
import { MaskedDate } from 'src/app/core/helpers/masked-date';

@Component({
  selector: 'app-establishment-area-pet-form',
  templateUrl: './establishment-area-pet-form.component.html'
})
export class EstablishmentAreaPetFormComponent implements OnInit {
  form: any;
  submitted = false;
  id = '0';
  isEdit = false;
  breeds: Breed[] = [];
  currentUser: any;
  imageName: string | undefined;
  public files: any = [];
  dateMask = MaskedDate;
  sexOptions = [
    { value: 0, label: 'Macho' },
    { value: 1, label: 'Femea' }
  ];

  constructor(
    private toastr: ToastrService,
    private router: Router,
    private route: ActivatedRoute,
    private petService: PetService,
    private breedService: BreedService,
    private authenticationService: AuthenticationService
  ) { }

  ngOnInit() {
    this.currentUser = this.authenticationService.getCurrentUser();

    this.form = new FormGroup({
      breedId: new FormControl('', Validators.compose([
        Validators.required
      ])),
      name: new FormControl('', Validators.compose([
        Validators.required,
        Validators.maxLength(150)
      ])),
      guardian: new FormControl('', Validators.compose([
        Validators.required,
        Validators.maxLength(150)
      ])),
      guardianWhatsApp: new FormControl('', Validators.compose([
                Validators.required,
        Validators.maxLength(20)
      ])),
      weight: new FormControl(0, Validators.compose([
        Validators.required,
        Validators.min(0)
      ])),
      sex: new FormControl('', Validators.compose([
        Validators.required
      ])),
          guardianEmail: new FormControl('', Validators.compose([
      Validators.email,
      Validators.maxLength(255)
    ])),
    guardianPhone: new FormControl('', Validators.compose([
      Validators.maxLength(20)
    ])),
      duoDate: new FormControl('', Validators.compose([
      Validators.required,
    ]))
    });

    this.breedService.getByFilter({}).subscribe(result => {
      this.breeds = result;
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
    this.petService.getById(this.id).subscribe(result => {
      this.form.patchValue({
        breedId: result.breedId,
        name: result.name,
        guardian: result.guardian,
        guardianEmail: result.guardianEmail,
        guardianPhone: result.guardianPhone,
        guardianWhatsApp: result.guardianWhatsApp,
        weight: result.weight,
        sex: result.sex,
        duoDate: this.normalizeDate(result.duoDate)
      });
    });
  }

    onOpenCalendar(container: any) {
    container.monthSelectHandler = (event: any): void => {
      container._store.dispatch(container._actions.select(event.date));
    };
    container.setViewMode('month');
  }

  onCancel() {
    this.router.navigate(['/establishment-area/pets']);
  }

  onSave() {
    this.submitted = true;

    if (this.form.invalid) {
      return;
    }

    const establishmentId = this.getEstablishmentId();
    const duoDate = this.toDate(this.form.controls.duoDate.value);
    if (!duoDate) {
      this.toastr.warning('Informe uma data de nascimento valida.', 'Atencao!');
      return;
    }

    const pet: Pet = {
      id: this.isEdit ? this.id : undefined,
      establishmentId: establishmentId ?? undefined,
      breedId: this.form.controls.breedId.value,
      name: this.form.controls.name.value,
      guardian: this.form.controls.guardian.value,
      guardianEmail: this.form.controls.guardianEmail.value,
      guardianPhone: this.form.controls.guardianPhone.value,
      guardianWhatsApp: this.form.controls.guardianWhatsApp.value,
      weight: Number(this.form.controls.weight.value),
      sex: Number(this.form.controls.sex.value),
      breedName: undefined,
      duoDate: duoDate
    };

    const request = this.isEdit
      ? this.petService.update(pet)
      : this.petService.save(pet);

    request.subscribe(() => {
      this.toastr.success(this.isEdit ? 'Registro atualizado com sucesso!' : 'Registro efetuado com sucesso!');
      return this.router.navigate(['/establishment-area/pets']);
    });
  }

  private getEstablishmentId() {
    return this.currentUser?.establishmentId ?? this.currentUser?.id;
  }

  private normalizeDate(value: any) {
    if (!value) {
      return '';
    }

    if (value.year && value.month && value.day) {
      return value;
    }

    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '';
    }

    return {
      year: date.getFullYear(),
      month: date.getMonth() + 1,
      day: date.getDate()
    };
  }

  private toDate(value: any) {
    if (!value) {
      return null;
    }

    if (value.year && value.month && value.day) {
      return new Date(value.year, value.month - 1, value.day, 0, 0, 0, 0);
    }

    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return null;
    }

    return date;
  }
}
