import type UserRoleModel from '@/core/models/UserRoleModel'
import UserRoleService from '@/core/services/UserRoleService'

export default class UserRoleLoader {
  static async getAll(): Promise<UserRoleModel[]> {
    return await UserRoleService.getAll()
  }
}
