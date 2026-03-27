import { defineStore } from 'pinia'
import AuthModel from '@/core/models/AuthModel'
import type { ResetPasswordCommand, ResetEmailCommand } from '@/core/models/AuthModel'
import type { LoginCommand, SignUpCommand } from '@/core/models/AuthModel'
import UserModel from '@/core/models/UserModel'
import { useAppStore } from '@/stores/app.store'
import { notify } from '@/plugins/notyf'
import CookieService from '@/core/services/CookieService'
import router from '@/router'
import type { SuccessResponse } from '@/core/models/BaseModel'
import AuthService from '../core/services/AuthService'

const user: string | undefined = CookieService.getCookie('user')
const tempVerifyEmail: string | undefined = CookieService.getCookie('temp_verify_email')
const authToken: string | undefined = CookieService.getCookie('authToken')

const getApiErrorMessage = (error: any, fallback: string): string => {
  const responseData = error?.response?.data

  if (typeof responseData === 'string' && responseData.trim().length > 0) {
    return responseData
  }

  if (typeof responseData?.message === 'string' && responseData.message.trim().length > 0) {
    return responseData.message
  }

  const validationMessage = responseData?.errors?.[0]?.message
  if (typeof validationMessage === 'string' && validationMessage.trim().length > 0) {
    return validationMessage
  }

  if (typeof error?.message === 'string' && error.message.trim().length > 0) {
    return error.message
  }

  return fallback
}

export const useAuthStore = defineStore('authStore', {
  state: () => ({
    user: (user ? JSON.parse(user) : undefined) as UserModel | undefined,
    authToken: authToken as string | undefined,
    tempVerifyEmail: tempVerifyEmail as string | undefined,
  }),
  actions: {
    setUser(user: UserModel | undefined): void {
      if (user) {
        CookieService.setCookie('user', JSON.stringify(user))
        this.user = new UserModel(user)
      } else {
        CookieService.deleteCookie('user')
        this.user = undefined
      }
    },
    setAuthToken(token: string | undefined): void {
      if (token) {
        CookieService.setCookie('authToken', token)
      } else {
        CookieService.deleteCookie('authToken')
      }

      this.authToken = token
    },
    setTempVerifyEmail(email: string | undefined): void {
      if (email) {
        CookieService.setCookie('temp_verify_email', email)
      } else {
        CookieService.deleteCookie('temp_verify_email')
      }
      this.tempVerifyEmail = email
    },
    /* API */
    async signIn(auth: LoginCommand): Promise<AuthModel | null> {
      try {
        return await useAppStore().execWithPending<AuthModel>(async (): Promise<AuthModel> => {
          const result: AuthModel = await AuthService.signIn(auth)
          this.setAuthToken(result.token)
          await this.fetchUser()
          await router.push({ name: 'home' })
          return result
        })
      } catch (e) {
        console.error(e)
        const apiErrorMessage: string = getApiErrorMessage(e, '')
        if (apiErrorMessage === 'Account is not active') {
          throw e
        }
        notify.error('Failed to sign in')
        throw e
      }
    },
    async signUp(auth: SignUpCommand): Promise<void> {
      try {
        await useAppStore().execWithPending<void>(async (): Promise<void> => {
          await AuthService.signUp(auth)
          this.setTempVerifyEmail(auth.email)
          await router.push({ name: 'account-validate' })
        })
      } catch (e) {
        console.error(e)
        const validationErrors: unknown = (e as any)?.response?.data?.errors
        const hasValidationErrors: boolean = Array.isArray(validationErrors) && validationErrors.length > 0
        if (!hasValidationErrors) {
          notify.error('Failed to sign up')
        }
        throw e
      }
    },
    async validateAccount(code: number, email: string): Promise<void> {
      try {
        const res: SuccessResponse = await AuthService.validateAccount({
          code,
          email: email,
        })
        notify.success(res.message)
        this.setTempVerifyEmail(undefined)
        await router.push({ name: 'login' })
      } catch (e) {
        console.error(e)
        throw e
      }
    },
    async fetchUser(): Promise<UserModel | null> {
      if (!this.authToken) return null
      try {
        return await useAppStore().execWithPending<UserModel>(async (): Promise<UserModel> => {
          const result: UserModel = await AuthService.getUser()
          this.setUser(result)
          return result
        })
      } catch (e) {
        this.setAuthToken(undefined)
        this.setUser(undefined)
        console.error(e)
        return null
      }
    },
    async signOut(): Promise<void> {
      this.setAuthToken(undefined)
      this.setUser(undefined)
      await router.push({ name: 'login' })
    },
    async forgotPassword(email: string): Promise<void> {
      try {
        await useAppStore().execWithPending<void>(async (): Promise<void> => {
          const res: SuccessResponse = await AuthService.forgotPassword(email)
          notify.success(res.message)
        })
      } catch (e) {
        console.error(e)
        notify.error('Failed to send forgot password email')
      }
    },
    async resetPassword(data: ResetPasswordCommand): Promise<void> {
      try {
        await useAppStore().execWithPending<void>(async (): Promise<void> => {
          await AuthService.resetPassword(data)
          this.setAuthToken(undefined)
          this.setUser(undefined)
          await router.push({ name: 'login' })
          notify.success('Password reset successfully')
        })
      } catch (e) {
        console.error(e)
        notify.error(getApiErrorMessage(e, 'Failed to reset password'))
        throw e
      }
    },
    async modifyEmail(email: string): Promise<void> {
      try {
        await useAppStore().execWithPending<void>(async (): Promise<void> => {
          await AuthService.modifyEmail(email)
          notify.success('An Email was sent to your old email address')
        })
      } catch (e) {
        console.error(e)
        notify.error('Failed to send email')
      }
    },
    async resetEmail(data: ResetEmailCommand): Promise<void> {
      try {
        await useAppStore().execWithPending<void>(async (): Promise<void> => {
          await AuthService.resetEmail(data)
          this.setAuthToken(undefined)
          this.setUser(undefined)
          await router.push({ name: 'login' })
          notify.success('Email reset successfully')
        })
      } catch (e) {
        console.error(e)
        notify.error(getApiErrorMessage(e, 'Failed to reset email'))
        throw e
      }
    },
  },
  getters: {
    isConnected(): boolean {
      return !!this.authToken && !!this.user
    },
  },
})
