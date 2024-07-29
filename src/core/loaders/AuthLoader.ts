import AuthService from '@/core/services/AuthService'
import AuthModel from '@/core/models/AuthModel'
import type { ResetEmailCommand } from '@/core/models/AuthModel'
import type { ResetPasswordCommand } from '@/core/models/AuthModel'
import type { LoginCommand, SignUpCommand, ValidateAccountCommand } from '@/core/models/AuthModel'
import UserModel from '@/core/models/UserModel'
import type { SuccessResponse } from '@/core/models/BaseModel'

export default class AuthLoader {
  static create(auth: AuthModel): AuthModel {
    return new AuthModel(auth)
  }

  static createUser(user: UserModel): UserModel {
    return new UserModel(user)
  }

  static async signIn(auth: LoginCommand): Promise<AuthModel> {
    const result = await AuthService.signIn(auth)
    return this.create(result)
  }

  static async signUp(auth: SignUpCommand): Promise<void> {
    await AuthService.signUp(auth)
  }

  static async validateAccount(params: ValidateAccountCommand): Promise<SuccessResponse> {
    return await AuthService.validateAccount(params)
  }

  static async getUser(): Promise<UserModel> {
    const result = await AuthService.getUser()
    return this.createUser(result)
  }

  static async forgotPassword(email: string): Promise<SuccessResponse> {
    return await AuthService.forgotPassword(email)
  }

  static async resetPassword(params: ResetPasswordCommand): Promise<void> {
    return await AuthService.resetPassword(params)
  }

  static async modifyEmail(email: string): Promise<void> {
    return await AuthService.modifyEmail(email)
  }

  static async resetEmail(params: ResetEmailCommand): Promise<void> {
    return await AuthService.resetEmail(params)
  }
}
