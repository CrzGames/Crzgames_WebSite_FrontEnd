import BaseApiService from '@/core/services/BaseApiService'
import UserModel from '@/core/models/UserModel'
import { SensitiveData } from '@/core/types/SensitiveData'

export default class UserService extends BaseApiService {
  static async getById(id: number): Promise<UserModel> {
    return await this.get(`/user/${id}`)
  }

  static async getByUsernameOrEmail(usernameOrEmail: string): Promise<UserModel[]> {
    return await this.get(`/users/by-username-or-email/${usernameOrEmail}`)
  }

  static async getAll(): Promise<UserModel[]> {
    return await this.get('/users')
  }

  static async updateUser(id: number, user: UserModel): Promise<void> {
    await this.put(`/user/${id}`, user)
  }

  static async updateUserRole(userId: number, roleId: number): Promise<void> {
    await this.put(`/user/${userId}/role/${roleId}`)
  }

  static async deleteUser(id: number): Promise<void> {
    await this.delete(`/user/${id}`)
  }

  static async updateRole(userId: number, roleId: number): Promise<void> {
    await this.put(`/user/${userId}/role/${roleId}`)
  }

  static async getVarsEnvironmentForUser(): Promise<SensitiveData> {
    return await this.get(`/user/sensitive-data`)
  }
}
