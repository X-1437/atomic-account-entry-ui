export interface LoginValues {
  username: string
  password: string
}

export interface RegistrationValues {
  uid: string
  cn: string
  mail: string
}

export type FieldErrors<T> = Partial<Record<keyof T, string>>

export function validateLogin(values: LoginValues): FieldErrors<LoginValues> {
  const errors: FieldErrors<LoginValues> = {}

  if (!values.username.trim()) errors.username = '请输入公司账号'
  if (!values.password) errors.password = '请输入密码'

  return errors
}

export function validateRegistration(
  values: RegistrationValues,
): FieldErrors<RegistrationValues> {
  const errors: FieldErrors<RegistrationValues> = {}
  const uid = values.uid.trim()
  const cn = values.cn.trim()
  const mail = values.mail.trim()

  if (!uid) {
    errors.uid = '请输入登录名'
  } else if (!/^[a-z][a-z0-9._-]*$/.test(uid)) {
    errors.uid = '登录名需以小写字母开头，仅可使用小写字母、数字、点、下划线和横线'
  }

  if (!cn) errors.cn = '请输入姓名'

  if (!mail) {
    errors.mail = '请输入企业邮箱'
  } else if (!/^[^\s@]+@atomicsh\.com$/i.test(mail)) {
    errors.mail = '请输入 @atomicsh.com 企业邮箱'
  }

  return errors
}
