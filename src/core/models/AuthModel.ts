export default class AuthModel {
  token: string
  tokenType: string
  expiresAt: string

  constructor(auth: AuthModel) {
    this.token = auth.token
    this.tokenType = auth.tokenType
    this.expiresAt = auth.expiresAt
  }
}

export type LoginCommand = {
  email: string
  password: string
}

export type SignUpCommand = {
  username: string
  email: string
  password: string
  password_confirmation: string
  ip_address: string // IP address lors de l'inscription
  currency_code: string // device monétaire (USD, EUR, etc.)
}

export type ValidateAccountCommand = {
  code: number
  email: string
}

export type ResetPasswordCommand = {
  token: string
  newPassword: string
  newPassword_confirmation: string
}

export type ResetEmailCommand = {
  token: string
  newEmail: string
}
