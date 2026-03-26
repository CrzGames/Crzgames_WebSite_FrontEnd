<template>
  <Form v-slot="{ meta }" class="flex flex-col gap-6" @submit="login">
    <CrzInput
      v-model:value="values.email"
      type="email"
      id="email"
      label="Email"
      rules="required|email"
      placeholder="email@crzgames.com"
    />

    <CrzInput v-model:value="values.password" type="password" id="password" label="Password" rules="required" />

    <slot />

    <CrzButton :disabled="!meta.valid" :load="buttonLoading" type="submit">
      {{ buttonLoading ? 'Loading...' : 'Login' }}
    </CrzButton>

    <CrzConfirmModal
      :show="showModal"
      :title="'Your account is not activated'"
      :message="'Please check your email for the verification code or click the Confirm button to resend an activation code by email.'"
      @update:show="showModal = $event"
      @ok="resendMailCodeActivationAccount"
      @cancel="showModal = false"
    />
  </Form>
</template>

<script lang="ts" setup>
import { Form } from 'vee-validate'
import { ref } from 'vue'
import { useAuthStore } from '@/stores/auth.store'
import CrzInput from '@/components/common/core/CrzInput.vue'
import CrzButton from '@/components/common/core/CrzButton.vue'
import CrzConfirmModal from '@/components/common/modals/CrzConfirmModal.vue'
import type { Ref } from 'vue'
import AuthService from '@/core/services/AuthService'

/* REFS */
const values = ref({
  email: '',
  password: '',
})
const buttonLoading: Ref<boolean> = ref(false)
const showModal: Ref<boolean> = ref(false)

/* METHODS */
const login: () => Promise<void> = async (): Promise<void> => {
  buttonLoading.value = true

  try {
    await useAuthStore().signIn(values.value)
  } catch (error: any) {
    const errorData: unknown = error?.response?.data
    const errorMessage: string =
      typeof errorData === 'string'
        ? errorData
        : errorData && typeof errorData === 'object' && 'message' in errorData
          ? String(errorData.message || '')
          : ''

    if (errorMessage === 'Account is not active') {
      showModal.value = true
    } else {
      console.error('Unexpected error:', error)
    }
  } finally {
    buttonLoading.value = false
  }
}

const resendMailCodeActivationAccount: () => Promise<void> = async (): Promise<void> => {
  // Implémenter la logique pour renvoyer le code de vérification
  await AuthService.resendNewCodeVerificationAccount(values.value.email)
  showModal.value = false
}
</script>
