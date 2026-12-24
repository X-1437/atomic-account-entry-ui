import type { LoginRequest } from './entry-client'
import type { RegistrationValues } from '../domain/validation'

function readText(form: HTMLFormElement, name: string, trim = true): string {
  const field = form.elements.namedItem(name)
  if (!(field instanceof HTMLInputElement)) return ''
  return trim ? field.value.trim() : field.value
}

export function readLoginValues(form: HTMLFormElement): LoginRequest {
  const remember = form.elements.namedItem('remember')

  return {
    username: readText(form, 'user'),
    password: readText(form, 'password', false),
    remember: remember instanceof HTMLInputElement && remember.checked,
  }
}

export function readRegistrationValues(form: HTMLFormElement): RegistrationValues {
  return {
    uid: readText(form, 'uid'),
    cn: readText(form, 'cn'),
    mail: readText(form, 'mail'),
  }
}
