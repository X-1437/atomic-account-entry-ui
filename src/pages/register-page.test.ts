import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { EntryClient } from '../application/entry-client'
import { mountRegisterPage } from './register-page'

describe('mountRegisterPage', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <form data-entry-form>
        <input name="uid" value="zhang_san">
        <p data-field-error="uid"></p>
        <input name="cn" value="张三">
        <p data-field-error="cn"></p>
        <input name="mail" value="zhangsan@atomicsh.com">
        <p data-field-error="mail"></p>
        <button type="submit"><span data-button-label>提交申请</span></button>
        <div data-form-status hidden></div>
      </form>
    `
  })

  it('submits only the existing account application fields', async () => {
    const register = vi.fn().mockResolvedValue({ kind: 'success', message: '申请已提交' })
    const client: EntryClient = { login: vi.fn(), register }

    mountRegisterPage(document, client)
    document.querySelector<HTMLFormElement>('form')!.requestSubmit()
    await vi.waitFor(() => expect(register).toHaveBeenCalledOnce())

    expect(register).toHaveBeenCalledWith({
      uid: 'zhang_san',
      cn: '张三',
      mail: 'zhangsan@atomicsh.com',
    })
  })
})
