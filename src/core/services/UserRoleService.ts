import BaseApiService from '@/core/services/BaseApiService'
import type UserRoleModel from '@/core/models/UserRoleModel'

export default class UserRoleService extends BaseApiService {
  static async getAll(): Promise<UserRoleModel[]> {
    return await this.get('/user-roles')
  }
}
