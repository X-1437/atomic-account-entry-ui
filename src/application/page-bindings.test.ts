import { beforeEach, describe, expect, it } from 'vitest'
import { readLoginValues, readRegistrationValues } from './page-bindings'

describe('page form serialization', () => {
  beforeEach(() => {
    document.body.innerHTML = ''
  })

  it('reads the login fields and remember choice', () => {
    document.body.innerHTML = `
      <form>
        <input name="user" value=" zhangsan ">
        <input name="password" value="secret">
        <input name="remember" type="checkbox" checked>
      </form>
    `

    expect(readLoginValues(document.querySelector('form')!)).toEqual({
      username: 'zhangsan',
      password: 'secret',
      remember: true,
    })
  })

  it('does not trim significant whitespace from passwords', () => {
    document.body.innerHTML = `
      <form>
        <input name="user" value="zhangsan">
        <input name="password" value=" secret ">
        <input name="remember" type="checkbox">
      </form>
    `

    expect(readLoginValues(document.querySelector('form')!).password).toBe(' secret ')
  })

  it('preserves the existing registration field contract', () => {
    document.body.innerHTML = `
      <form>
        <input name="uid" value=" zhang_san ">
        <input name="cn" value=" 张三 ">
        <input name="mail" value=" ZHANGSAN@ATOMICSH.COM ">
      </form>
    `

    expect(readRegistrationValues(document.querySelector('form')!)).toEqual({
      uid: 'zhang_san',
      cn: '张三',
      mail: 'ZHANGSAN@ATOMICSH.COM',
    })
  })
})
