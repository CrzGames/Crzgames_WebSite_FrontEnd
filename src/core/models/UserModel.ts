import BaseModel from '@/core/models/BaseModel'
import type UserRoleModel from '@/core/models/UserRoleModel'
import { UserRoles } from '@/core/enums/UserRoles'

export default class UserModel extends BaseModel {
  id: number
  username: string
  email: string
  roles_id: number
  userRole: UserRoleModel
  currency_code: string
  ip_address: string
  ip_region: string
  is_active: number
  active_code: number

  constructor(user: UserModel) {
    super(user.created_at, user.updated_at)
    this.id = user.id
    this.username = user.username
    this.email = user.email
    this.roles_id = user.roles_id
    this.userRole = user.userRole
    this.currency_code = user.currency_code
    this.ip_address = user.ip_address
    this.ip_region = user.ip_region
    this.is_active = user.is_active
    this.active_code = user.active_code
  }

  get roleName(): string {
    return this.userRole.name
  }
  get isSupport(): boolean {
    return this.isAdmin || this.isModerator || this.isStaff
  }
  get isAdmin(): boolean {
    return this.roleName === UserRoles.ADMIN
  }
  get isModerator(): boolean {
    return this.roleName === UserRoles.MODERATOR
  }
  get isStaff(): boolean {
    return this.roleName === UserRoles.STAFF
  }
}
