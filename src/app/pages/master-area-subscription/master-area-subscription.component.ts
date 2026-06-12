import { Establishment } from '../../core/models/establishment-model';
import { Component, OnInit, TemplateRef, Output, EventEmitter} from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { BsModalService, BsModalRef } from 'ngx-bootstrap/modal';
import { Router } from '@angular/router';
import { EstablishmentService } from '../../core/services/establishment.service';
import { AuthenticationService } from '../../core/services/authentication.service';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { FileHelper } from '../../core/helpers/file-helper';
import { Subscription } from '../../core/models/subscription-model';
import { SubscriptionService } from '../../core/services/subscription.service';
import { Plan } from '../../core/models/plan-model';

@Component({
  selector: 'app-master-area-subscription',
  templateUrl: './master-area-subscription.component.html'
})

export class MasterAreaSubscriptionComponent implements OnInit {
  modalRef: BsModalRef | undefined;
  form: any;
  loading = false;
  submitted = false;
  public isActive = false;
  public lstUsers: any[] = [];
  public lst: any[] = [];
  establishment: any;
  public subscription: Subscription = new Subscription();
  public lstEstablishment: Establishment[] = [];
  @Output() action = new EventEmitter();
  page = 1;
  pageSize = 10;
  public modalDelete: BsModalRef = new BsModalRef();

  constructor(
    private modalService: BsModalService,
    private formBuilder: FormBuilder,
    private toastr: ToastrService,
    private fileHelper: FileHelper,
    private subscriptionService: SubscriptionService,
    private establishmentService: EstablishmentService,
    private router: Router
  ) {
  }

  ngOnInit() {
    const establishment = new FormControl('');
  
    this.form = new FormGroup({
      establishment: establishment,
    });

      this.establishmentService.getAllEstablishment().subscribe(result => {
      this.lstEstablishment = result;
  })
  }

  onSubmit() {
    const filter: Subscription = new Subscription();
    if (this.form.controls.establishment.value) {
      filter.establishmentId = this.form.controls.establishment.value;
   }
   this.subscriptionService.getByFilter(filter).subscribe(result => {
    this.lst = result;
   });

}

  onNew() {
    this.router.navigate([`/master-area-subscription/0/0`]);
  }

  onReset() {
    this.form.reset();
  }
    
  downloadFile(item: any) {
      this.fileHelper.DownloadFile(item);
  }

  closeDelete() {
    this.modalDelete.hide();
    }

    confirmDelete() {
      this.subscriptionService.deleteById(this.subscription).subscribe(() => {
        const index: number = this.lst.indexOf(this.subscription);
        if (index !== -1) {
          this.lst.splice(index, 1);
        }
        this.closeDelete();
        this.toastr.success('Excluído com sucesso!', '');
      });
    }
  
    deleteById(template: TemplateRef<any>, item: Subscription) {
      this.subscription = item;
      this.modalDelete = this.modalService.show(template, { class: 'modal-md' });
    }

    getDueDate(plan: Plan, date: Date) {
      let returnDate = new Date(date);
      returnDate.setMonth(
        (returnDate.getMonth()+plan.qtdMonth!)
        )

      returnDate.setDate(returnDate.getDate());
      return returnDate;
    }

}
