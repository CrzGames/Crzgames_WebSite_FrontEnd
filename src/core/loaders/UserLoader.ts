import UserModel from '@/core/models/UserModel'
import UserService from '@/core/services/UserService'
import { SensitiveData } from '@/core/types/SensitiveData'

export default class UserLoader {
  static async getById(id: number): Promise<UserModel> {
    return await UserService.getById(id)
  }

  static async getByUsernameOrEmail(usernameOrEmail: string): Promise<UserModel[]> {
    return await UserService.getByUsernameOrEmail(usernameOrEmail)
  }

  static async getAll(): Promise<UserModel[]> {
    return await UserService.getAll()
  }

  static async updateUser(id: number, user: UserModel): Promise<void> {
    await UserService.updateUser(id, user)
  }

  static async updateUserRole(userId: number, roleId: number): Promise<void> {
    await UserService.updateUserRole(userId, roleId)
  }

  static async deleteUser(id: number): Promise<void> {
    await UserService.deleteUser(id)
  }

  static async updateRole(userId: number, roleId: number): Promise<void> {
    await UserService.updateRole(userId, roleId)
  }

  static async getVarsEnvironmentForUser(): Promise<SensitiveData> {
    return await UserService.getVarsEnvironmentForUser()
  }
}
