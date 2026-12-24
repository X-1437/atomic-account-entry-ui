import type { EntryClient } from '../application/entry-client'
import { bindEntryForm } from '../application/form-controller'
import { readRegistrationValues } from '../application/page-bindings'
import { validateRegistration } from '../domain/validation'

export function mountRegisterPage(root: ParentNode, client: EntryClient): void {
  const form = root.querySelector<HTMLFormElement>('[data-entry-form]')
  if (!form) return

  bindEntryForm(form, {
    serialize: () => readRegistrationValues(form),
    validate: validateRegistration,
    submit: (values) => client.register(values),
  })
}
