import { Component, OnInit, TemplateRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import { Establishment } from '../../../core/models/establishment-model';
import { EstablishmentExamination } from '../../../core/models/establishment-examination-model';
import { Examination } from '../../../core/models/examination-model';
import { EstablishmentService } from '../../../core/services/establishment.service';
import { EstablishmentExaminationService } from '../../../core/services/establishment-examination.service';
import { ExaminationService } from '../../../core/services/examination.service';

@Component({
  selector: 'app-establishment-area-examination',
  templateUrl: './establishment-area-examination.component.html'
})
export class EstablishmentAreaExaminationComponent implements OnInit {
  form: any;
  lst: EstablishmentExamination[] = [];
  item: EstablishmentExamination = new EstablishmentExamination();
  establishments: Establishment[] = [];
  examinations: Examination[] = [];
  page = 1;
  pageSize = 10;
  modalDelete: BsModalRef = new BsModalRef();

  constructor(
    private modalService: BsModalService,
    private toastr: ToastrService,
    private establishmentExaminationService: EstablishmentExaminationService,
    private establishmentService: EstablishmentService,
    private examinationService: ExaminationService,
    private router: Router
  ) { }

  ngOnInit() {
    this.form = new FormGroup({
      establishmentId: new FormControl(''),
      examinationId: new FormControl('')
    });

    this.examinationService.getAllExamination().subscribe(result => {
      this.examinations = result;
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

    this.establishmentExaminationService.getByFilter(filter).subscribe(result => {
      this.lst = result;
      this.page = 1;
    });
  }

  onNew() {
    this.router.navigate(['/establishment-area/examinations/0/0']);
  }

  onEdit(item: EstablishmentExamination) {
    this.router.navigate([`/establishment-area/examinations/${item.id}/1`]);
  }

  onReset() {
    this.form.reset({
      establishmentId: '',
      examinationId: ''
    });

    this.search();
  }

  deleteById(template: TemplateRef<any>, item: EstablishmentExamination) {
    this.item = item;
    this.modalDelete = this.modalService.show(template, { class: 'modal-md' });
  }

  confirmDelete() {
    if (!this.item.id) {
      return;
    }

    this.establishmentExaminationService.deleteById(this.item.id).subscribe(() => {
      this.lst = this.lst.filter(x => x.id !== this.item.id);
      this.closeDelete();
      this.toastr.success('Excluido com sucesso!', '');
    });
  }

  closeDelete() {
    this.modalDelete.hide();
  }
}
