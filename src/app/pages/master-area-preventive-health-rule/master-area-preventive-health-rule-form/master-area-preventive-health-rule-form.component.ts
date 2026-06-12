import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Breed } from '../../../core/models/breed-model';
import { Disease } from '../../../core/models/disease-model';
import { Examination } from '../../../core/models/examination-model';
import { PreventiveAction } from '../../../core/models/preventive-action-model';
import { PreventiveHealthRule } from '../../../core/models/preventive-health-rule-model';
import { BreedService } from '../../../core/services/breed.service';
import { DiseaseService } from '../../../core/services/disease.service';
import { ExaminationService } from '../../../core/services/examination.service';
import { PreventiveActionService } from '../../../core/services/preventive-action.service';
import { PreventiveHealthRuleService } from '../../../core/services/preventive-health-rule.service';

@Component({
  selector: 'app-master-area-preventive-health-rule-form',
  templateUrl: './master-area-preventive-health-rule-form.component.html'
})
export class MasterAreaPreventiveHealthRuleFormComponent implements OnInit {
  form: any;
  submitted = false;
  id = '0';
  isEdit = false;
  breeds: Breed[] = [];
  examinations: Examination[] = [];
  diseases: Disease[] = [];
  preventiveActions: PreventiveAction[] = [];

  constructor(
    private toastr: ToastrService,
    private router: Router,
    private route: ActivatedRoute,
    private breedService: BreedService,
    private examinationService: ExaminationService,
    private diseaseService: DiseaseService,
    private preventiveActionService: PreventiveActionService,
    private preventiveHealthRuleService: PreventiveHealthRuleService
  ) { }

  ngOnInit() {
    this.form = new FormGroup({
      breedId: new FormControl('', Validators.compose([Validators.required])),
      examinationId: new FormControl(''),
      diseaseId: new FormControl('', Validators.compose([Validators.required])),
      preventiveActionId: new FormControl(''),
      monthsTrigger: new FormControl('', Validators.compose([Validators.required, Validators.min(1)])),
    }, { validators: this.requireExaminationOrPreventiveAction() });

    this.loadLookups();

    this.route.params.subscribe(params => {
      this.id = params['id'] ?? '0';
      this.isEdit = params['isEdit'] === '1';

      if (this.isEdit && this.id !== '0') {
        this.loadRule();
      }
    });
  }

  get f() { return this.form.controls; }

  loadLookups() {
    this.breedService.getByFilter({}).subscribe(result => {
      this.breeds = result;
    });

    this.examinationService.getAllExamination().subscribe(result => {
      this.examinations = result;
    });

    this.diseaseService.getAllDisease().subscribe(result => {
      this.diseases = result;
    });

    this.preventiveActionService.getAllPreventiveAction().subscribe(result => {
      this.preventiveActions = result;
    });
  }

  loadRule() {
    this.preventiveHealthRuleService.getById(this.id).subscribe(result => {
      this.form.patchValue({
        breedId: result.breedId,
        examinationId: result.examinationId,
        diseaseId: result.diseaseId,
        preventiveActionId: result.preventiveActionId,
        monthsTrigger: result.monthsTrigger,
        active: result.active
      });
    });
  }

  onCancel() {
    this.router.navigate(['/master-area-preventive-health-rule']);
  }

  onSave() {
    this.submitted = true;

    if (this.form.invalid) {
      return;
    }

    const rule: PreventiveHealthRule = {
      id: this.isEdit ? this.id : undefined,
      breedId: this.form.controls.breedId.value,
      examinationId: this.form.controls.examinationId.value || undefined,
      diseaseId: this.form.controls.diseaseId.value,
      preventiveActionId: this.form.controls.preventiveActionId.value || undefined,
      monthsTrigger: Number(this.form.controls.monthsTrigger.value),
      breedName: undefined,
      examinationName: undefined,
      diseaseName: undefined,
      preventiveActionName: undefined,
      frequency: undefined,
      active: undefined
    };

    const request = this.isEdit
      ? this.preventiveHealthRuleService.update(rule)
      : this.preventiveHealthRuleService.save(rule);

    request.subscribe(() => {
      this.toastr.success(this.isEdit ? 'Registro atualizado com sucesso!' : 'Registro efetuado com sucesso!');
      return this.router.navigate(['/master-area-preventive-health-rule']);
    });
  }

  private requireExaminationOrPreventiveAction(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const examinationId = control.get('examinationId')?.value;
      const preventiveActionId = control.get('preventiveActionId')?.value;

      return examinationId || preventiveActionId
        ? null
        : { examinationOrPreventiveActionRequired: true };
    };
  }
}
