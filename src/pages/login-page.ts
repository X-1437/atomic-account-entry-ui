import type { EntryClient, LoginRequest } from '../application/entry-client'
import { bindEntryForm } from '../application/form-controller'
import { readLoginValues } from '../application/page-bindings'
import { validateLogin } from '../domain/validation'

export function mountLoginPage(root: ParentNode, client: EntryClient): void {
  const form = root.querySelector<HTMLFormElement>('[data-entry-form]')
  if (!form) return

  bindEntryForm<LoginRequest>(form, {
    serialize: () => readLoginValues(form),
    validate: validateLogin,
    submit: (values) => client.login(values),
    pendingLabel: '正在登录…',
  })
}
