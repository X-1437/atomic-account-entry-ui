import type { LoginValues, RegistrationValues } from '../domain/validation'

export interface LoginRequest extends LoginValues {
  remember: boolean
}

export interface FormResult {
  kind: 'success' | 'error'
  message: string
}

export interface EntryClient {
  login(request: LoginRequest): Promise<FormResult>
  register(request: RegistrationValues): Promise<FormResult>
}

interface DemoClientOptions {
  delayMs?: number
}

function wait(delayMs: number): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, delayMs))
}

export function createDemoEntryClient(options: DemoClientOptions = {}): EntryClient {
  const delayMs = options.delayMs ?? 650

  return {
    async login() {
      await wait(delayMs)
      return { kind: 'error', message: '账号或密码不正确，请重试。' }
    },
    async register() {
      await wait(delayMs)
      return {
        kind: 'success',
        message: '申请已提交，请留意企业邮箱中的后续通知。',
      }
    },
  }
}
