import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Establishment } from '../../../core/models/establishment-model';
import { EstablishmentService } from '../../../core/services/establishment.service';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-master-area-establishment-form',
  templateUrl: './master-area-establishment-form.component.html'
})
export class MasterAreaEstablishmentFormComponent implements OnInit {
  form: any;
  submitted = false;
  id = '0';
  isEdit = false;
  typeCompanies = [
    { value: 0, label: 'Clinica Veterinaria' },
    { value: 1, label: 'Plano de Saude' }
  ];
  public fileToUpload: any;
  uploaded = false;
  public files: any = [];
  logo: any;
  public file: any;

  constructor(
    private toastr: ToastrService,
    private router: Router,
    private route: ActivatedRoute,
    private establishmentService: EstablishmentService
  ) { }

  ngOnInit() {
    this.form = new FormGroup({
      name: new FormControl('', Validators.compose([
        Validators.required,
        Validators.maxLength(150)
      ])),
      contactName: new FormControl('', Validators.compose([
        Validators.required,
        Validators.maxLength(150)
      ])),
      email: new FormControl('', Validators.compose([
        Validators.required,
        Validators.email
      ])),
      phone: new FormControl('', Validators.compose([
        Validators.required,
        Validators.maxLength(20)
      ])),
      cnpj: new FormControl('', Validators.compose([
        Validators.required,
        Validators.maxLength(20)
      ])),
      postalCode: new FormControl('', Validators.compose([
        Validators.required,
        Validators.maxLength(20)
      ])),
      address: new FormControl('', Validators.compose([
        Validators.required,
        Validators.maxLength(255)
      ])),
      description: new FormControl('', Validators.compose([
        Validators.maxLength(1000)
      ])),
      logo: new FormControl('', Validators.compose([
        Validators.maxLength(255)
      ])),
      numberInsightsWeek: new FormControl(0, Validators.compose([
        Validators.required,
        Validators.min(0)
      ])),
      typeCompany: new FormControl('', Validators.compose([
        Validators.required
      ])),
      active: new FormControl(true, Validators.compose([
        Validators.required
      ]))
    });

    this.route.params.subscribe(params => {
      this.id = params['id'] ?? '0';
      this.isEdit = params['isEdit'] === '1';

      if (this.isEdit && this.id !== '0') {
        this.loadEstablishment();
      }
    });
  }

  get f() { return this.form.controls; }

  loadEstablishment() {
    this.establishmentService.getById(this.id).subscribe(result => {
      this.logo = this.getImage(result.logo);
      this.form.patchValue({
        name: result.name,
        contactName: result.contactName,
        email: result.email,
        phone: result.phone,
        cnpj: result.cnpj,
        postalCode: result.postalCode,
        address: result.address,
        description: result.description,
        logo: result.logo,
        numberInsightsWeek: result.numberInsightsWeek,
        typeCompany: result.typeCompany,
        active: result.active
      });
    });
  }

  onCancel() {
    this.router.navigate(['/master-area-establishment']);
  }

  onSave() {
    if(this.logo === undefined && this.files.length === 0) {
      this.toastr.error('Obrigatório selecionar uma logomarca pa a Empresa!')
      return;
    }
    this.submitted = true;

    if (this.form.invalid) {
      return;
    }

    const formData = new FormData();
    if (this.files.length > 0) {
      this.files.forEach((f: { file: Blob; }) => {
        formData.append('file', f.file);
      });
    }

    const establishment: Establishment = {
      id: this.isEdit ? this.id : undefined,
      name: this.form.controls.name.value,
      contactName: this.form.controls.contactName.value,
      email: this.form.controls.email.value,
      phone: this.form.controls.phone.value,
      cnpj: this.form.controls.cnpj.value,
      postalCode: this.form.controls.postalCode.value,
      address: this.form.controls.address.value,
      description: this.form.controls.description.value,
      numberInsightsWeek: Number(this.form.controls.numberInsightsWeek.value),
      typeCompany: Number(this.form.controls.typeCompany.value),
      active: this.form.controls.active.value,
      logo: undefined
    };

    if (this.isEdit) {
      formData.append('id', this.id);
    }

    formData.append('establishment', JSON.stringify(establishment));

    const request = this.isEdit
      ? this.establishmentService.update(formData)
      : this.establishmentService.save(formData);

    request.subscribe(() => {
      this.toastr.success(this.isEdit ? 'Registro atualizado com sucesso!' : 'Registro efetuado com sucesso!');
      return this.router.navigate(['/master-area-establishment']);
    });
  }

  getImage(imageName: any) {
    return environment.urlImagesEstablishments + imageName;
}

onFileChange(event: any) {
  if (event.target.files.length > 0) {
    for (const file of event.target.files) {
      this.files.push({ file });
    }
  }
}

deleteImage() {
  this.logo = undefined;
}
}
