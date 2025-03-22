import { defineStore } from 'pinia'
import UserRoleModel from '@/core/models/UserRoleModel'
import { notify } from '@/plugins/notyf'
import UserRoleService from '../core/services/UserRoleService'

export const useUserRoleStore = defineStore('userRoleStore', {
  state: () => ({
    userRoles: [] as UserRoleModel[],
  }),
  actions: {
    async fetchAllUserRoles(): Promise<void> {
      try {
        this.userRoles = await UserRoleService.getAll()
      } catch (error) {
        notify.error('User roles not found')
        throw new Error('User roles not found')
      }
    },
  },
})
