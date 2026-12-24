import type { FormResult } from './entry-client'

type FieldErrors = Record<string, string | undefined>

interface EntryFormOptions<T extends object> {
  validate(values: T): FieldErrors
  serialize(): T
  submit(values: T): Promise<FormResult>
  pendingLabel?: string
}

function renderFieldErrors(form: HTMLFormElement, errors: FieldErrors): void {
  form.querySelectorAll<HTMLElement>('[data-field-error]').forEach((element) => {
    const fieldName = element.dataset.fieldError
    const input = fieldName
      ? form.elements.namedItem(fieldName)
      : null
    const message = fieldName ? errors[fieldName] : undefined

    element.textContent = message ?? ''
    if (input instanceof HTMLElement) {
      if (message) {
        input.setAttribute('aria-invalid', 'true')
      } else {
        input.removeAttribute('aria-invalid')
      }
    }
  })
}

export function bindEntryForm<T extends object>(
  form: HTMLFormElement,
  options: EntryFormOptions<T>,
): void {
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]')
  const buttonLabel = button?.querySelector<HTMLElement>('[data-button-label]')
  const status = form.querySelector<HTMLElement>('[data-form-status]')
  const idleLabel = buttonLabel?.textContent ?? ''
  let isPending = false

  form.addEventListener('submit', async (event) => {
    event.preventDefault()
    if (isPending) return

    const values = options.serialize()
    const errors = options.validate(values)
    renderFieldErrors(form, errors)

    if (Object.values(errors).some(Boolean)) {
      const firstInvalid = form.querySelector<HTMLElement>('[aria-invalid="true"]')
      firstInvalid?.focus()
      return
    }

    isPending = true
    if (status) {
      status.hidden = true
      status.textContent = ''
      delete status.dataset.kind
    }
    if (button) {
      button.disabled = true
      button.setAttribute('aria-busy', 'true')
    }
    if (buttonLabel) buttonLabel.textContent = options.pendingLabel ?? '正在提交…'

    try {
      const result = await options.submit(values)
      if (status) {
        status.hidden = false
        status.dataset.kind = result.kind
        status.textContent = result.message
      }
    } catch {
      if (status) {
        status.hidden = false
        status.dataset.kind = 'error'
        status.textContent = '服务暂时不可用，请稍后重试。'
      }
    } finally {
      isPending = false
      if (button) {
        button.disabled = false
        button.removeAttribute('aria-busy')
      }
      if (buttonLabel) buttonLabel.textContent = idleLabel
    }
  })
}
