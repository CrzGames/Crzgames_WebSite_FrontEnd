<template>
  <Form v-slot="{ meta }" class="flex flex-col gap-6" @submit="signUp">
    <div class="flex flex-col gap-6">
      <CrzInput
        v-model:value="values.username"
        type="username"
        id="username"
        label="Username"
        rules="required"
        placeholder="username"
        @input="clearError('username')"
      />
      <span v-if="formErrors.username" class="text-red-500">{{ formErrors.username }}</span>

      <CrzInput
        v-model:value="values.email"
        type="email"
        id="email"
        label="Email"
        rules="required|email"
        placeholder="email@crzgames.com"
        @input="clearError('email')"
      />
      <span v-if="formErrors.email" class="text-red-500">{{ formErrors.email }}</span>
    </div>
    <div class="flex flex-col gap-6">
      <CrzInput
        v-model:value="values.password"
        type="password"
        id="password"
        label="Password"
        rules="required|complex_password"
      />
      <CrzInput
        v-model:value="values.password_confirmation"
        type="password"
        id="password_confirmation"
        label="Confirm password"
        rules="required|confirmed:@password"
      />

      <!-- CGU et CGV checkboxes -->
      <div class="flex items-start gap-2">
        <CrzCheckbox
          v-model:value="values.acceptedCGU"
          id="acceptedTerms"
          rules="required:true"
          @update:checked="updateCheckboxCGU($event)"
        />
        <label for="acceptedTerms" class="text-sm">
          I accept the
          <a href="/terms-of-service" target="_blank" rel="noopener noreferrer" class="text-blue-500"
            >Terms of Service</a
          >
        </label>
      </div>

      <div class="flex items-start gap-2">
        <CrzCheckbox
          v-model:value="values.acceptedCGV"
          id="acceptedPrivacy"
          rules="required:true"
          @update:checked="updateCheckboxCGV($event)"
        />
        <label for="acceptedPrivacy" class="text-sm">
          I accept the
          <a href="/terms-of-sales" target="_blank" rel="noopener noreferrer" class="text-blue-500">Terms of Sales</a>
        </label>
      </div>
    </div>
    <CrzButton
      :disabled="!meta.valid || !values.acceptedCGU || !values.acceptedCGV || buttonLoading"
      :load="buttonLoading"
      type="submit"
    >
      {{ buttonLoading ? 'Loading...' : 'Signup' }}
    </CrzButton>

    <CrzConfirmModal
      :show="showModal"
      :title="'VPN/Proxy Detected'"
      :message="'Our system has detected that you are using a VPN, Proxy, or Tor network, which is not allowed during the registration process. Please disable your VPN, Proxy, or Tor service and click OK to proceed, or contact support for more information.'"
      @update:show="showModal = $event"
      @ok="showModal = false"
      @cancel="showModal = false"
    />
    <CrzConfirmModal
      :show="showSignupValidationModal"
      :title="signupValidationModalTitle"
      :message="signupValidationModalMessage"
      @update:show="showSignupValidationModal = $event"
      @ok="showSignupValidationModal = false"
      @cancel="showSignupValidationModal = false"
    />
  </Form>
</template>

<script lang="ts" setup>
import { Form } from 'vee-validate'
import { ref } from 'vue'
import { useAuthStore } from '@/stores/auth.store'
import CrzButton from '@/components/common/core/CrzButton.vue'
import CrzInput from '@/components/common/core/CrzInput.vue'
import type { Ref } from 'vue'
import CrzCheckbox from '@/components/common/ui/CrzCheckbox.vue'
import CrzConfirmModal from '@/components/common/modals/CrzConfirmModal.vue'
import { ProxyCheckIOResponse, StripeService } from '@/core/services/StripeService'

/* TYPES */
type SignUp = {
  username: string
  email: string
  password: string
  password_confirmation: string
  ip_address: string
  currency_code: string
  acceptedCGU: boolean
  acceptedCGV: boolean
}
type ApiValidationError = {
  message?: string
  rule?: string
  field?: string
}

/* REFS */
const values: Ref<SignUp> = ref({
  username: '',
  email: '',
  password: '',
  password_confirmation: '',
  ip_address: '',
  currency_code: '',
  acceptedCGU: false,
  acceptedCGV: false,
})
const buttonLoading: Ref<boolean> = ref(false)
const formErrors: Ref<{ [key: string]: string }> = ref({})
const showModal: Ref<boolean> = ref(false)
const showSignupValidationModal: Ref<boolean> = ref(false)
const signupValidationModalTitle: Ref<string> = ref('Signup error')
const signupValidationModalMessage: Ref<string> = ref(
  'Your signup request contains invalid data. Please review the highlighted fields and try again.',
)

/* METHODS */
const updateCheckboxCGU: (checked: boolean) => void = (checked: boolean): void => {
  values.value.acceptedCGU = checked
}
const updateCheckboxCGV: (checked: boolean) => void = (checked: boolean): void => {
  values.value.acceptedCGV = checked
}

const clearError: (fieldName: string) => void = (fieldName: string): void => {
  if (formErrors.value[fieldName]) {
    delete formErrors.value[fieldName]
  }
}

const isUniqueRule: (rule?: string) => boolean = (rule?: string): boolean =>
  rule === 'unique' || rule === 'database.unique'

const getValidationErrors: (error: any) => ApiValidationError[] = (error: any): ApiValidationError[] => {
  const errors: unknown = error?.response?.data?.errors
  return Array.isArray(errors) ? (errors as ApiValidationError[]) : []
}

const openUniqueConstraintModal: (hasEmailConflict: boolean, hasUsernameConflict: boolean) => void = (
  hasEmailConflict: boolean,
  hasUsernameConflict: boolean,
): void => {
  if (hasEmailConflict && hasUsernameConflict) {
    signupValidationModalTitle.value = 'Username and email already used'
    signupValidationModalMessage.value =
      'This username and this email are already associated with existing accounts. Please choose both a different username and a different email.'
    showSignupValidationModal.value = true
    return
  }

  if (hasEmailConflict) {
    signupValidationModalTitle.value = 'Email already used'
    signupValidationModalMessage.value =
      'This email address is already associated with an account. Please choose another email address.'
    showSignupValidationModal.value = true
    return
  }

  if (hasUsernameConflict) {
    signupValidationModalTitle.value = 'Username already used'
    signupValidationModalMessage.value =
      'This username is already associated with an account. Please choose another username.'
    showSignupValidationModal.value = true
  }
}

const handleServerValidationErrors: (validationErrors: ApiValidationError[]) => void = (
  validationErrors: ApiValidationError[],
): void => {
  let hasEmailConflict = false
  let hasUsernameConflict = false

  validationErrors.forEach((err: ApiValidationError) => {
    if (err.field === 'email' && isUniqueRule(err.rule)) {
      formErrors.value.email = 'This email is already used'
      hasEmailConflict = true
      return
    }

    if (err.field === 'username' && err.rule === 'maxLength') {
      formErrors.value.username = 'The username is too long'
      return
    }

    if (err.field === 'username' && err.rule === 'minLength') {
      formErrors.value.username = 'The username is too short'
      return
    }

    if (err.field === 'username' && isUniqueRule(err.rule)) {
      formErrors.value.username = 'This username is already used'
      hasUsernameConflict = true
      return
    }

    if (err.field && err.message) {
      formErrors.value[err.field] = err.message
    }
  })

  openUniqueConstraintModal(hasEmailConflict, hasUsernameConflict)
}

/**
 * SignUp user
 * @returns {Promise<void>}
 */
const signUp: () => Promise<void> = async (): Promise<void> => {
  // Passage du bouton en mode chargement
  buttonLoading.value = true

  // Réinitialisation des erreurs
  formErrors.value = {}

  // Vérification de l'IP pour détecter les VPN/Proxy
  const response: ProxyCheckIOResponse | undefined = await verifyIsVPNProxy()
  if (!response || response?.isProxyOrVPN) {
    buttonLoading.value = false
    return
  }

  // Ajout de l'adresse IP et device monétaire
  values.value.ip_address = response?.ip_address
  values.value.currency_code = response?.currency.code

  // Envoi de la requête d'inscription
  try {
    await useAuthStore().signUp(values.value)
  } catch (error: any) {
    const validationErrors: ApiValidationError[] = getValidationErrors(error)

    if (validationErrors.length > 0) {
      handleServerValidationErrors(validationErrors)
    } else {
      console.error('Unexpected error:', error)
    }
  } finally {
    buttonLoading.value = false
  }
}

const verifyIsVPNProxy: () => Promise<ProxyCheckIOResponse | undefined> = async (): Promise<
  ProxyCheckIOResponse | undefined
> => {
  try {
    // Récupération de l'adresse IP via ipify
    const ipifyResponse: Response = await fetch('https://api.ipify.org?format=json')
    const ipData: any = await ipifyResponse.json()

    // Envoi de l'IP au back-end via POST pour vérification
    const data: ProxyCheckIOResponse = await StripeService.checkProxyVPN(ipData.ip)
    if (data.isProxyOrVPN) {
      // VPN/Proxy détecté, affichage du modal
      showModal.value = true
      return undefined
    }

    // Pas de VPN/Proxy détecté, retourne l'IP
    data.ip_address = ipData.ip
    return data
  } catch (error) {
    console.error('Erreur lors de la récupération ou vérification de l’IP:', error)
  }
}
</script>
