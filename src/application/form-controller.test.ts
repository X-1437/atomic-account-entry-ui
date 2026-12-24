import { beforeEach, describe, expect, it, vi } from 'vitest'
import { bindEntryForm } from './form-controller'

describe('bindEntryForm', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <form data-entry-form>
        <label for="email">企业邮箱</label>
        <input id="email" name="mail">
        <p id="email-error" data-field-error="mail"></p>
        <button type="submit"><span data-button-label>提交申请</span></button>
        <div data-form-status hidden></div>
      </form>
    `
  })

  it('shows field errors and does not submit invalid values', async () => {
    const submit = vi.fn()
    const form = document.querySelector<HTMLFormElement>('[data-entry-form]')!
    bindEntryForm(form, {
      validate: () => ({ mail: '请输入 @atomicsh.com 企业邮箱' }),
      serialize: () => ({ mail: 'bad@example.com' }),
      submit,
    })

    form.requestSubmit()
    await Promise.resolve()

    expect(submit).not.toHaveBeenCalled()
    expect(document.querySelector('[data-field-error="mail"]')?.textContent).toBe(
      '请输入 @atomicsh.com 企业邮箱',
    )
    expect(document.querySelector('#email')?.getAttribute('aria-invalid')).toBe('true')
  })

  it('disables submission while pending and announces the result', async () => {
    let resolveSubmit: ((value: { kind: 'success'; message: string }) => void) | undefined
    const pending = new Promise<{ kind: 'success'; message: string }>((resolve) => {
      resolveSubmit = resolve
    })
    const form = document.querySelector<HTMLFormElement>('[data-entry-form]')!
    const button = form.querySelector<HTMLButtonElement>('button')!
    const status = form.querySelector<HTMLElement>('[data-form-status]')!

    bindEntryForm(form, {
      validate: () => ({}),
      serialize: () => ({ mail: 'zhangsan@atomicsh.com' }),
      submit: () => pending,
    })

    form.requestSubmit()
    await Promise.resolve()

    expect(button.disabled).toBe(true)
    expect(button.getAttribute('aria-busy')).toBe('true')

    resolveSubmit?.({ kind: 'success', message: '申请已提交' })
    await pending
    await Promise.resolve()

    expect(button.disabled).toBe(false)
    expect(status.hidden).toBe(false)
    expect(status.dataset.kind).toBe('success')
    expect(status.textContent).toBe('申请已提交')
  })

  it('ignores repeated submissions while a request is pending', async () => {
    const submit = vi.fn(() => new Promise<{ kind: 'success'; message: string }>(() => undefined))
    const form = document.querySelector<HTMLFormElement>('[data-entry-form]')!

    bindEntryForm(form, {
      validate: () => ({}),
      serialize: () => ({ mail: 'zhangsan@atomicsh.com' }),
      submit,
    })

    form.requestSubmit()
    form.requestSubmit()
    await Promise.resolve()

    expect(submit).toHaveBeenCalledTimes(1)
  })
})
