import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { finalize } from 'rxjs';
import { Breed } from 'src/app/core/models/breed-model';
import { Insight } from 'src/app/core/models/insight-model';
import { InsightSearchFilter } from 'src/app/core/models/insight-search-filter-model';
import { BreedService } from 'src/app/core/services/breed.service';
import { InsightService } from 'src/app/core/services/insight.service';

@Component({
  selector: 'app-main',
  templateUrl: './main.component.html'
})

export class MainComponent implements OnInit {
  form!: FormGroup;
  submitted = false;
  isLoadingBreeds = false;
  isSearching = false;
  breeds: Breed[] = [];
  insights: Insight[] = [];
  errorMessage = '';

  constructor(
    private readonly breedService: BreedService,
    private readonly insightService: InsightService
  ) {}

  ngOnInit() {
    const breedId = new FormControl<string | null>(null, Validators.compose([
      Validators.required,
    ]));
    const petAge = new FormControl<string>('', Validators.compose([
      Validators.required,
      Validators.pattern(/^\d+$/),
      MainComponent.maxYearsValidator(30)
    ]));

    this.form = new FormGroup({
      breedId,
      petAge
    });

    this.loadBreeds();
  }

  get breedControl(): FormControl<string | null> {
    return this.form.get('breedId') as FormControl<string | null>;
  }

  get ageControl(): FormControl<string> {
    return this.form.get('petAge') as FormControl<string>;
  }

  static maxYearsValidator(maxYears: number) {
    return (control: AbstractControl): ValidationErrors | null => {
      const rawValue = `${control.value ?? ''}`.trim();
      if (!rawValue) {
        return null;
      }

      const parsedValue = Number(rawValue);
      if (!Number.isFinite(parsedValue) || parsedValue > maxYears) {
        return { maxYears: true };
      }

      return null;
    };
  }

  onPetAgeInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    const digitsOnly = input.value.replace(/\D/g, '');

    if (!digitsOnly) {
      this.ageControl.setValue('', { emitEvent: false });
      input.value = '';
      return;
    }

    const normalizedValue = Math.min(Number(digitsOnly), 30).toString();
    this.ageControl.setValue(normalizedValue, { emitEvent: false });
    input.value = normalizedValue;
  }

  loadBreeds(): void {
    this.isLoadingBreeds = true;
    this.breedService.getByFilter({ name: '' })
      .pipe(finalize(() => {
        this.isLoadingBreeds = false;
      }))
      .subscribe({
        next: (response) => {
          this.breeds = response ?? [];
        },
        error: () => {
          this.errorMessage = 'Nao foi possivel carregar as racas. Tente novamente.';
        }
      });
  }

  onSubmit(): void {
    this.submitted = true;
    this.errorMessage = '';

    if (this.form.invalid) {
      this.insights = [];
      return;
    }

    const filter: InsightSearchFilter = {
      breedId: this.breedControl.value as string,
      qtdMonths: Number(this.ageControl.value) * 12
    };

    this.isSearching = true;
    this.insightService.searchByBreedAndAge(filter)
      .pipe(finalize(() => {
        this.isSearching = false;
      }))
      .subscribe({
        next: (response) => {
          this.insights = response ?? [];
        },
        error: () => {
          this.insights = [];
          this.errorMessage = 'Nao foi possivel buscar insights para os filtros informados.';
        }
      });
  }

  formatAge(months: number): string {
  if (!months && months !== 0) return '';

  const years = Math.floor(months / 12);
  const remainingMonths = months % 12;

  let result = '';

  if (years > 0) {
    result += years === 1 ? '1 ano' : `${years} anos`;
  }

  if (remainingMonths > 0) {
    if (result) result += ' e ';
    result += remainingMonths === 1 ? '1 mês' : `${remainingMonths} meses`;
  }

  return result || '0 meses';
}

}

