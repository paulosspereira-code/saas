import { AbstractControl, ValidationErrors } from '@angular/forms';

export function cpfValidator(control: AbstractControl): ValidationErrors | null {
  const cpf = control.value;

  if (!cpf) return null;

  // Remove tudo que não for número
  const cleaned = cpf.replace(/\D+/g, '');

  // CPF precisa ter 11 dígitos
  if (cleaned.length !== 11) {
    return { cpfInvalid: true };
  }

  // Elimina CPFs com todos os dígitos iguais
  if (/^(\d)\1{10}$/.test(cleaned)) {
    return { cpfInvalid: true };
  }

  // Validação do primeiro dígito
  let sum = 0;
  for (let i = 0; i < 9; i++) {
    sum += Number(cleaned[i]) * (10 - i);
  }

  let firstDigit = (sum * 10) % 11;
  if (firstDigit === 10) firstDigit = 0;

  if (firstDigit !== Number(cleaned[9])) {
    return { cpfInvalid: true };
  }

  // Validação do segundo dígito
  sum = 0;
  for (let i = 0; i < 10; i++) {
    sum += Number(cleaned[i]) * (11 - i);
  }

  let secondDigit = (sum * 10) % 11;
  if (secondDigit === 10) secondDigit = 0;

  if (secondDigit !== Number(cleaned[10])) {
    return { cpfInvalid: true };
  }

  return null; // CPF válido
}
