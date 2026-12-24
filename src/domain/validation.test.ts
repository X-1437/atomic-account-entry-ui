import { describe, expect, it } from 'vitest'
import { validateLogin, validateRegistration } from './validation'

describe('validateLogin', () => {
  it('rejects blank account and password values', () => {
    expect(validateLogin({ username: '  ', password: '' })).toEqual({
      username: '请输入公司账号',
      password: '请输入密码',
    })
  })

  it('accepts a complete login request', () => {
    expect(validateLogin({ username: 'zhangsan', password: 'secret' })).toEqual({})
  })
})

describe('validateRegistration', () => {
  it('rejects an invalid login name without inventing a length limit', () => {
    expect(
      validateRegistration({ uid: '1-Zhang', cn: '张三', mail: 'zhangsan@atomicsh.com' }),
    ).toEqual({ uid: '登录名需以小写字母开头，仅可使用小写字母、数字、点、下划线和横线' })
  })

  it('accepts underscores in login names', () => {
    expect(
      validateRegistration({ uid: 'zhang_san', cn: '张三', mail: 'zhangsan@atomicsh.com' }),
    ).toEqual({})
  })

  it('rejects non-company email addresses', () => {
    expect(
      validateRegistration({ uid: 'zhangsan', cn: '张三', mail: 'zhangsan@example.com' }),
    ).toEqual({ mail: '请输入 @atomicsh.com 企业邮箱' })
  })

  it('normalizes surrounding whitespace before validating fields', () => {
    expect(
      validateRegistration({
        uid: ' zhangsan ',
        cn: ' 张三 ',
        mail: ' ZHANGSAN@ATOMICSH.COM ',
      }),
    ).toEqual({})
  })
})
