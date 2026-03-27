<template>
  <main class="relative z-20">
    <h1 class="mt-6 text-center text-2xl font-bold uppercase md:text-3xl">Account Settings</h1>

    <div class="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div class="rounded-xl border border-gray-700 bg-slate-900 p-4 shadow sm:p-7">
        <div class="mb-8">
          <h2 class="text-xl font-bold text-gray-200">Profile</h2>
          <p class="text-sm text-gray-300">Manage your username, password and email.</p>
        </div>

        <Form v-slot="{ meta }" @submit="updateUser">
          <div class="grid gap-8">
            <div class="grid items-center gap-2 sm:grid-cols-12 sm:gap-6">
              <div class="sm:col-span-3">
                <label for="af-account-email" class="inline-block text-gray-200"> Username </label>
              </div>

              <div class="sm:col-span-9">
                <CrzInput
                  :value="user?.username || ''"
                  @update:value="updateUsername($event)"
                  type="username"
                  id="username"
                  rules="required"
                  placeholder="username"
                />
                <span v-if="formErrors.username" class="mt-2 block text-sm text-red-500">{{
                  formErrors.username
                }}</span>
              </div>
            </div>

            <div class="grid items-center gap-2 sm:grid-cols-12 sm:gap-6">
              <div class="sm:col-span-3">
                <label for="af-account-email" class="inline-block text-gray-200"> Password </label>
              </div>

              <div class="sm:col-span-9">
                <button
                  type="button"
                  class="inline-flex items-center gap-x-1.5 font-medium text-blue-400 decoration-2 underline-offset-4 hover:underline disabled:cursor-not-allowed disabled:opacity-60"
                  :disabled="buttonSendResetPasswordLoading"
                  @click="sendResetPasswordEmail"
                >
                  {{ buttonSendResetPasswordLoading ? 'Sending...' : 'Reset my password' }}
                </button>
              </div>
            </div>

            <div class="grid items-center gap-2 sm:grid-cols-12 sm:gap-6">
              <div class="sm:col-span-3">
                <label for="af-account-email" class="inline-block text-gray-200"> Email </label>
              </div>

              <div class="sm:col-span-9">
                <button
                  type="button"
                  class="inline-flex items-center gap-x-1.5 font-medium text-blue-400 decoration-2 underline-offset-4 hover:underline disabled:cursor-not-allowed disabled:opacity-60"
                  :disabled="buttonSendResetEmailLoading"
                  @click="sendResetEmail"
                >
                  {{ buttonSendResetEmailLoading ? 'Sending...' : 'Change my email' }}
                </button>
              </div>
            </div>
          </div>

          <div class="mt-5 flex justify-end gap-x-2">
            <CrzButton :disabled="!meta.valid" :load="buttonLoading" type="submit">
              {{ buttonLoading ? 'Loading...' : 'Save changes' }}
            </CrzButton>
          </div>
        </Form>
      </div>
    </div>

    <CrzConfirmModal
      :show="showUsernameAlreadyUsedModal"
      :title="'Username already used'"
      :message="'This username is already associated with an existing account. Please choose a different username.'"
      @update:show="showUsernameAlreadyUsedModal = $event"
      @ok="showUsernameAlreadyUsedModal = false"
      @cancel="showUsernameAlreadyUsedModal = false"
    />
  </main>
</template>

<script lang="ts" setup>
import CrzInput from '@/components/common/core/CrzInput.vue'
import { ref } from 'vue'
import type { Ref } from 'vue'
import { useAuthStore } from '@/stores/auth.store'
import CrzButton from '@/components/common/core/CrzButton.vue'
import { Form } from 'vee-validate'
import { useUserStore } from '@/stores/user.store'
import UserModel from '@/core/models/UserModel'
import { setMeta } from '@/plugins/crz-seo'
import { notify } from '@/plugins/notyf'
import { onMounted } from 'vue'
import CrzConfirmModal from '@/components/common/modals/CrzConfirmModal.vue'

setMeta({
  title: 'Account',
})

const user: Ref<UserModel | undefined> = ref(useAuthStore().user)
const buttonLoading: Ref<boolean> = ref(false)
const buttonSendResetPasswordLoading: Ref<boolean> = ref(false)
const buttonSendResetEmailLoading: Ref<boolean> = ref(false)
const formErrors: Ref<{ username?: string }> = ref({})
const showUsernameAlreadyUsedModal: Ref<boolean> = ref(false)

const authStore = useAuthStore()

type ApiValidationError = {
  message?: string
  rule?: string
  field?: string
}

onMounted(async (): Promise<void> => {
  await authStore.fetchUser()
  user.value = authStore.user
})

const updateUsername: (value: string) => void = (value: string): void => {
  if (user.value) {
    user.value.username = value
  }

  if (formErrors.value.username) {
    delete formErrors.value.username
  }
}

const isUniqueRule: (rule?: string) => boolean = (rule?: string): boolean =>
  rule === 'unique' || rule === 'database.unique'

const getValidationErrors: (error: any) => ApiValidationError[] = (error: any): ApiValidationError[] => {
  const errors: unknown = error?.response?.data?.errors
  return Array.isArray(errors) ? (errors as ApiValidationError[]) : []
}

const updateUser: () => Promise<void> = async (): Promise<void> => {
  buttonLoading.value = true
  formErrors.value = {}

  if (!user.value) {
    buttonLoading.value = false
    return
  }

  try {
    await useUserStore().updateUser(user.value)
    notify.success('User updated successfully')
  } catch (error: any) {
    const validationErrors: ApiValidationError[] = getValidationErrors(error)
    const hasUsernameConflict: boolean = validationErrors.some(
      (validationError: ApiValidationError): boolean =>
        validationError.field === 'username' && isUniqueRule(validationError.rule),
    )

    if (hasUsernameConflict) {
      formErrors.value.username = 'This username is already used'
      showUsernameAlreadyUsedModal.value = true
      return
    }

    notify.error('Unable to update your account settings')
  } finally {
    buttonLoading.value = false
  }
}

const sendResetPasswordEmail: () => Promise<void> = async (): Promise<void> => {
  await authStore.fetchUser()
  const currentEmail: string | undefined = authStore.user?.email || user.value?.email

  if (!currentEmail) {
    notify.error('Unable to find your current email address')
    return
  }

  buttonSendResetPasswordLoading.value = true

  try {
    await authStore.forgotPassword(currentEmail)
  } finally {
    buttonSendResetPasswordLoading.value = false
  }
}

const sendResetEmail: () => Promise<void> = async (): Promise<void> => {
  await authStore.fetchUser()
  const currentEmail: string | undefined = authStore.user?.email || user.value?.email

  if (!currentEmail) {
    notify.error('Unable to find your current email address')
    return
  }

  buttonSendResetEmailLoading.value = true

  try {
    await authStore.modifyEmail(currentEmail)
  } finally {
    buttonSendResetEmailLoading.value = false
  }
}
</script>
