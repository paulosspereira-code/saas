import { Component, OnInit, TemplateRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import { Breed } from '../../core/models/breed-model';
import { Disease } from '../../core/models/disease-model';
import { Examination } from '../../core/models/examination-model';
import { PreventiveAction } from '../../core/models/preventive-action-model';
import { PreventiveHealthRule } from '../../core/models/preventive-health-rule-model';
import { BreedService } from '../../core/services/breed.service';
import { DiseaseService } from '../../core/services/disease.service';
import { ExaminationService } from '../../core/services/examination.service';
import { PreventiveActionService } from '../../core/services/preventive-action.service';
import { PreventiveHealthRuleService } from '../../core/services/preventive-health-rule.service';

@Component({
  selector: 'app-master-area-preventive-health-rule',
  templateUrl: './master-area-preventive-health-rule.component.html'
})
export class MasterAreaPreventiveHealthRuleComponent implements OnInit {
  form: any;
  lst: PreventiveHealthRule[] = [];
  breeds: Breed[] = [];
  examinations: Examination[] = [];
  diseases: Disease[] = [];
  preventiveActions: PreventiveAction[] = [];
  page = 1;
  pageSize = 10;
  public rule: PreventiveHealthRule = new PreventiveHealthRule();
  public modalDelete: BsModalRef = new BsModalRef();

  constructor(
    private toastr: ToastrService,
    private modalService: BsModalService,
    private router: Router,
    private breedService: BreedService,
    private examinationService: ExaminationService,
    private diseaseService: DiseaseService,
    private preventiveActionService: PreventiveActionService,
    private preventiveHealthRuleService: PreventiveHealthRuleService
  ) { }

  ngOnInit() {
    this.form = new FormGroup({
      breedId: new FormControl(''),
      examinationId: new FormControl(''),
      diseaseId: new FormControl(''),
      active: new FormControl('')
    });

    this.loadLookups();
    this.search();
  }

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

  onSubmit() {
    this.search();
  }

  search() {
    const filter: any = {};

    if (this.form.controls.breedId.value) {
      filter.breedId = this.form.controls.breedId.value;
    }

    if (this.form.controls.examinationId.value) {
      filter.examinationId = this.form.controls.examinationId.value;
    }

    if (this.form.controls.diseaseId.value) {
      filter.diseaseId = this.form.controls.diseaseId.value;
    }

    if (this.form.controls.active.value !== '' && this.form.controls.active.value !== null) {
      filter.active = this.form.controls.active.value === 'true';
    }

    this.preventiveHealthRuleService.getByFilter(filter).subscribe(result => {
      this.lst = result;
      this.page = 1;
    });
  }

  onNew() {
    this.router.navigate(['/master-area-preventive-health-rule/0/0']);
  }

  onEdit(item: PreventiveHealthRule) {
    this.router.navigate([`/master-area-preventive-health-rule/${item.id}/1`]);
  }

  onReset() {
    this.form.reset({
      breedId: '',
      examinationId: '',
      diseaseId: '',
      active: ''
    });
    this.search();
  }

  toggleStatus(item: PreventiveHealthRule) {
    if (!item.id) {
      return;
    }

    const request = item.active
      ? this.preventiveHealthRuleService.deactivate(item.id)
      : this.preventiveHealthRuleService.activate(item.id);

    request.subscribe(() => {
      item.active = !item.active;
      this.toastr.success(item.active ? 'Regra ativada com sucesso!' : 'Regra desativada com sucesso!');
    });
  }

  closeDelete() {
    this.modalDelete.hide();
  }

  confirmDelete() {
    if (!this.rule.id) {
      return;
    }

    this.preventiveHealthRuleService.deleteById(this.rule.id).subscribe(() => {
      const index: number = this.lst.indexOf(this.rule);
      if (index !== -1) {
        this.lst.splice(index, 1);
      }
      this.closeDelete();
      this.toastr.success('Excluido com sucesso!');
    });
  }

  deleteById(template: TemplateRef<any>, item: PreventiveHealthRule) {
    this.rule = item;
    this.modalDelete = this.modalService.show(template, { class: 'modal-md' });
  }

  getPreventiveActionDescription(item: PreventiveHealthRule) {
    return item.preventiveActionName || '';
  }
}
