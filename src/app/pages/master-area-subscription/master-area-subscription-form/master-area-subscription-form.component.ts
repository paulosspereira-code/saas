import { Component, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { Router, ActivatedRoute } from '@angular/router';
import { FormGroup, FormBuilder, Validators, FormControl } from '@angular/forms';
import { EstablishmentService } from '../../../core/services/establishment.service';
import { Subscription } from '../../../core/models/subscription-model';
import { MaskedDate } from '../../../core/helpers/masked-date';
import { PlanService } from '../../../core/services/plan.service';
import { Plan } from '../../../core/models/plan-model';
import { SubscriptionService } from '../../../core/services/subscription.service';
import { AuthenticationService } from '../../../core/services/authentication.service';

@Component({
  selector: 'app-master-area-subscription-form',
  templateUrl: './master-area-subscription-form.component.html'
})

export class MasterAreaSubscriptionFormComponent implements OnInit {

  form: any;
  plans: any[] = [];
  modules: any[] = [];
  establishments: any[] = [];
  dateMask = MaskedDate;
  public submitted = false;
  currentUser: any;

  constructor(private toastr: ToastrService,
    private router: Router,
    private formBuilder: FormBuilder,
    private route: ActivatedRoute,
    private subscriptionService: SubscriptionService,
    private planService: PlanService,
    private establishmentService: EstablishmentService,
    private authenticationService: AuthenticationService
) {
  }

  ngOnInit() {

    const plan = new FormControl('', Validators.compose([
      Validators.required,
    ]));

    const subscriptionDate = new FormControl('', Validators.compose([
      Validators.required,
    ]));

    const value = new FormControl('', Validators.compose([
      Validators.required,
    ]));

    const establishment = new FormControl('', Validators.compose([
      Validators.required,
    ]));

    const tolerance = new FormControl('', Validators.compose([
      Validators.required,
    ]));

    this.form = new FormGroup({
      plan: plan,
      establishment: establishment,
      subscriptionDate: subscriptionDate,
      value: value,
      tolerance: tolerance
    });

    this.currentUser = this.authenticationService.getCurrentUser();

    this.planService.getByFilter({ active: true }).subscribe(result => {
      this.plans = result;
    });

    this.establishmentService.getAllEstablishment().subscribe(result => {
      this.establishments = result;
    });
  }

  get f() { return this.form.controls; }

  onCancel() {
    this.router.navigate([`/master-area-subscription`]);
  }

  onSave() {
    this.submitted = true;
    if (this.form.invalid) {
      return;
    }

    const selectedPlan = this.plans.find((plan: Plan) => plan.id === this.form.controls.plan.value);
    const subscriptionDate = new Date(this.form.controls.subscriptionDate.value.year,
      this.form.controls.subscriptionDate.value.month - 1,
      this.form.controls.subscriptionDate.value.day, 0, 0, 0, 0);

    const subscription = {
      userId: this.currentUser?.userId,
      establishmentId: this.form.controls.establishment.value,
      planId: this.form.controls.plan.value,
      planValue: selectedPlan?.planValue ?? Number(this.form.controls.value.value ?? 0),
      subscriptionDate: subscriptionDate,
      active: true,
      paymentId: null
    };

      this.subscriptionService.saveByAdm(subscription).subscribe(() => {
        this.toastr.success('Registro efetuado com sucesso!');
        return this.router.navigate(['/master-area-subscription']);
      });
  }

  onChangePlan() {
    if (this.form.controls.plan.value) {
      const selectedPlan = this.plans.find((plan: Plan) => plan.id === this.form.controls.plan.value);
      if (selectedPlan) {
        this.form.controls.value.setValue(selectedPlan.planValue);
      }
    }
  }

  onOpenCalendar(container: any) {
    container.monthSelectHandler = (event: any): void => {
      container._store.dispatch(container._actions.select(event.date));
    };
    container.setViewMode('month');
  }

}

