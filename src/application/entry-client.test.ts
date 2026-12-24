import { describe, expect, it } from 'vitest'
import { createDemoEntryClient } from './entry-client'

describe('createDemoEntryClient', () => {
  it('returns the same neutral acknowledgement for registration submissions', async () => {
    const client = createDemoEntryClient({ delayMs: 0 })

    await expect(
      client.register({ uid: 'zhangsan', cn: '张三', mail: 'zhangsan@atomicsh.com' }),
    ).resolves.toEqual({
      kind: 'success',
      message: '申请已提交，请留意企业邮箱中的后续通知。',
    })
  })

  it('uses a generic error for demo login failures', async () => {
    const client = createDemoEntryClient({ delayMs: 0 })

    await expect(
      client.login({ username: 'unknown', password: 'incorrect', remember: false }),
    ).resolves.toEqual({
      kind: 'error',
      message: '账号或密码不正确，请重试。',
    })
  })
})
