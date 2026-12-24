import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { EntryClient } from '../application/entry-client'
import { mountLoginPage } from './login-page'

describe('mountLoginPage', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <form data-entry-form>
        <input name="user" value="zhangsan">
        <p data-field-error="username"></p>
        <input name="password" value="secret">
        <p data-field-error="password"></p>
        <input name="remember" type="checkbox" checked>
        <button type="submit"><span data-button-label>登录</span></button>
        <div data-form-status hidden></div>
      </form>
    `
  })

  it('submits the existing login contract to the entry client', async () => {
    const login = vi.fn().mockResolvedValue({ kind: 'error', message: '账号或密码不正确，请重试。' })
    const client: EntryClient = { login, register: vi.fn() }

    mountLoginPage(document, client)
    document.querySelector<HTMLFormElement>('form')!.requestSubmit()
    await vi.waitFor(() => expect(login).toHaveBeenCalledOnce())

    expect(login).toHaveBeenCalledWith({ username: 'zhangsan', password: 'secret', remember: true })
  })
})
