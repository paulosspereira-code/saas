import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Establishment } from '../../../../core/models/establishment-model';
import { EstablishmentExamination } from '../../../../core/models/establishment-examination-model';
import { Examination } from '../../../../core/models/examination-model';
import { EstablishmentService } from '../../../../core/services/establishment.service';
import { EstablishmentExaminationService } from '../../../../core/services/establishment-examination.service';
import { ExaminationService } from '../../../../core/services/examination.service';

@Component({
  selector: 'app-establishment-area-examination-form',
  templateUrl: './establishment-area-examination-form.component.html'
})
export class EstablishmentAreaExaminationFormComponent implements OnInit {
  form: any;
  submitted = false;
  id = '0';
  isEdit = false;
  establishments: Establishment[] = [];
  examinations: Examination[] = [];

  constructor(
    private toastr: ToastrService,
    private router: Router,
    private route: ActivatedRoute,
    private establishmentExaminationService: EstablishmentExaminationService,
    private establishmentService: EstablishmentService,
    private examinationService: ExaminationService
  ) { }

  ngOnInit() {
    this.form = new FormGroup({
      examinationId: new FormControl('', Validators.compose([
        Validators.required
      ])),
      examinationValue: new FormControl(0, Validators.compose([
        Validators.required
      ]))
    });

    this.examinationService.getAllExamination().subscribe(result => {
      this.examinations = result;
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
    this.establishmentExaminationService.getById(this.id).subscribe(result => {
      this.form.patchValue({
        examinationId: result.examinationId,
        examinationValue: result.examinationValue
      });
    });
  }

  onCancel() {
    this.router.navigate(['/establishment-area/examinations/']);
  }

  onSave() {
    this.submitted = true;

    if (this.form.invalid) {
      return;
    }

    const entity: EstablishmentExamination = {
      id: this.isEdit ? this.id : undefined,
      examinationId: this.form.controls.examinationId.value,
      examinationValue: Number(this.form.controls.examinationValue.value),
      examinationName: undefined
    };

    const request = this.isEdit
      ? this.establishmentExaminationService.update(entity)
      : this.establishmentExaminationService.save(entity);

    request.subscribe(() => {
      this.toastr.success(this.isEdit ? 'Registro atualizado com sucesso!' : 'Registro efetuado com sucesso!');
      return this.router.navigate(['/establishment-area/examinations/']);
    });
  }
}
