import { defineStore } from 'pinia'
import UserModel from '@/core/models/UserModel'
import UserLoader from '@/core/loaders/UserLoader'
import { useRouter } from 'vue-router'
import { AxiosError } from 'axios'
import { notify } from '@/plugins/notyf'
import { SensitiveData } from '@/core/types/SensitiveData'

export const useUserStore = defineStore('userStore', {
  state: () => ({
    users: [] as UserModel[],
  }),
  actions: {
    async fetchUserById(id: number): Promise<UserModel | null> {
      try {
        return await UserLoader.getById(id)
      } catch (error) {
        return this.manageError(error as AxiosError)
      }
    },

    async fetchUserByUsernameOrEmail(usernameOrEmail: string): Promise<void> {
      try {
        this.users = await UserLoader.getByUsernameOrEmail(usernameOrEmail)
      } catch (error) {
        await this.manageError(error as AxiosError)
      }
    },

    async fetchAllUsers(): Promise<UserModel[]> {
      try {
        const users: UserModel[] = await UserLoader.getAll()
        this.users = users
        return users
      } catch (error) {
        await this.manageError(error as AxiosError)
        return []
      }
    },

    async updateUser(user: UserModel): Promise<void> {
      try {
        await UserLoader.updateUser(user.id, user)
      } catch (error) {
        await this.manageError(error as AxiosError)
      }
    },

    async deleteUser(id: number): Promise<void> {
      try {
        await UserLoader.deleteUser(id)
      } catch (error) {
        await this.manageError(error as AxiosError)
      }
    },

    async updateUserRole(userId: number, roleId: number): Promise<void> {
      try {
        await UserLoader.updateUserRole(userId, roleId)
        notify.success('User role updated')
      } catch (error) {
        await this.manageError(error as AxiosError)
      }
    },

    async manageError(error: AxiosError): Promise<null> {
      if (error && error.response && error.response.status === 401) {
        const router = useRouter()
        await router.push({ name: 'home' })
      } else {
        console.error(error.message)
      }
      return null
    },

    async getVarsEnvironmentForUser(): Promise<SensitiveData | null> {
      try {
        return await UserLoader.getVarsEnvironmentForUser()
      } catch (error) {
        return await this.manageError(error as AxiosError)
      }
    },
  },
})
