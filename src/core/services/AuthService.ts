import BaseApiService from '@/core/services/BaseApiService'
import AuthModel from '@/core/models/AuthModel'
import type { ValidateAccountCommand, ResetEmailCommand, ResetPasswordCommand } from '@/core/models/AuthModel'
import type { LoginCommand, SignUpCommand } from '@/core/models/AuthModel'
import UserModel from '@/core/models/UserModel'
import type { SuccessResponse } from '@/core/models/BaseModel'

export default class AuthService extends BaseApiService {
  static async signIn(auth: LoginCommand): Promise<AuthModel> {
    return await this.post('/signin', auth)
  }

  static async signUp(auth: SignUpCommand): Promise<void> {
    await this.post('/signup', auth)
  }

  static async validateAccount(params: ValidateAccountCommand): Promise<SuccessResponse> {
    return await this.post('/verify', params)
  }

  static async getUser(): Promise<UserModel> {
    return await this.get('/user')
  }

  static async forgotPassword(email: string): Promise<SuccessResponse> {
    return await this.post('/forgot-password', { email })
  }

  static async resetPassword(params: ResetPasswordCommand): Promise<void> {
    return await this.post('/reset-password', params)
  }

  static async modifyEmail(email: string): Promise<void> {
    return await this.post('/modify-email', { email })
  }

  static async resetEmail(params: ResetEmailCommand): Promise<void> {
    return await this.post('/reset-email', params)
  }

  static async resendNewCodeVerificationAccount(email: string): Promise<void> {
    return await this.post('/resend-code', { email: email })
  }
}
