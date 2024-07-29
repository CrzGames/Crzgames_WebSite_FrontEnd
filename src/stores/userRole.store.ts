import { defineStore } from 'pinia'
import UserRoleModel from '@/core/models/UserRoleModel'
import UserRoleLoader from '@/core/loaders/UserRoleLoader'
import { notify } from '@/plugins/notyf'

export const useUserRoleStore = defineStore('userRoleStore', {
  state: () => ({
    userRoles: [] as UserRoleModel[],
  }),
  actions: {
    async fetchAllUserRoles(): Promise<void> {
      try {
        this.userRoles = await UserRoleLoader.getAll()
      } catch (error) {
        notify.error('User roles not found')
        throw new Error('User roles not found')
      }
    },
  },
})
