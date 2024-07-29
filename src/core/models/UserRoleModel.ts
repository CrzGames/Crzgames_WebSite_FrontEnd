import BaseModel from '@/core/models/BaseModel'

export default class UserRoleModel extends BaseModel {
  id: number
  name: string

  constructor(role: UserRoleModel) {
    super(role.created_at, role.updated_at)
    this.id = role.id
    this.name = role.name
  }
}
