<template>
  <div class="flex min-h-screen items-center justify-center px-4">
    <form v-show="!loadingStripe" id="payment-form" class="w-full max-w-lg rounded-lg bg-gray-900 p-8 shadow-lg">
      <div id="payment-element" class="mb-6">
        <!-- Stripe Elements will go here -->
      </div>
      <div v-if="loading" class="flex items-center justify-center">
        <div class="spinner"></div>
      </div>
      <button
        v-if="!loading"
        @click="confirmPaymentIntent($event)"
        class="w-full rounded bg-yellow-500 px-4 py-2 font-bold text-black hover:bg-yellow-600"
      >
        Pay
      </button>
    </form>
    <div v-if="loadingStripe" class="flex items-center justify-center">
      <div class="spinner"></div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted, watch, reactive } from 'vue'
import {
  loadStripe,
  Stripe,
  StripeElements,
  StripePaymentElement,
  StripePaymentElementOptions,
} from '@stripe/stripe-js'
import type { Appearance } from '@stripe/stripe-js'
import { useAuthStore } from '@/stores/auth.store'
import { useUserStore } from '@/stores/user.store'
import { PaymentIntentResponse, StripeService } from '@/core/services/StripeService'
import type { PaymentIntentCommand } from '@/core/services/StripeService'
import type { Ref } from 'vue'
import type { CartItem } from '@/core/types/CartItem'
import { SensitiveData } from '@/core/types/SensitiveData'

/* PROPS */
const props = defineProps<{
  cartItems: CartItem[]
}>()

/* REFS */
const loading: Ref<boolean> = ref<boolean>(false)
const loadingStripe: Ref<boolean> = ref<boolean>(true)
const createPaymentIntentInProgress: Ref<boolean> = ref<boolean>(false)

/* STRIPE */
let stripe: Stripe | null = null
let stripeElements: StripeElements | null = null
let stripePaymentElement: StripePaymentElement | null = null

/* STATE */
const state = reactive({
  sensitiveData: null as SensitiveData | null,
})

/* HOOKS */
/**
 * Hook appelé lorsque le composant est monté
 * @returns {Promise<void>}
 */
onMounted(async (): Promise<void> => {
  await loadStripeScript()
})

/* WATCHERS */
watch(
  () => props.cartItems,
  async (): Promise<void> => {
    if (!createPaymentIntentInProgress.value) {
      await createPaymentIntent()
    }
  },
  { deep: true },
)

/* METHODS */
/**
 * Charge le script Stripe et crée une intention de paiement
 * @returns {Promise<void>}
 */
const loadStripeScript: () => Promise<void> = async (): Promise<void> => {
  try {
    await createPaymentIntent()
  } catch (error) {
    console.error('Error loading Stripe script:', error)
  } finally {
    loadingStripe.value = false
  }
}

/**
 * Crée une intention de paiement pour Stripe
 * @returns {Promise<void>}
 */
const createPaymentIntent: () => Promise<void> = async (): Promise<void> => {
  if (createPaymentIntentInProgress.value) return
  createPaymentIntentInProgress.value = true

  try {
    if (!state.sensitiveData) {
      state.sensitiveData = await useUserStore().getVarsEnvironmentForUser()
    }

    if (!state.sensitiveData || !state.sensitiveData.STRIPE_PUBLIC_KEY) return

    stripe = await loadStripe(state.sensitiveData.STRIPE_PUBLIC_KEY)
    if (!stripe) return

    const paymentIntentCommands: PaymentIntentCommand[] = []
    for (const cartItem of props.cartItems) {
      paymentIntentCommands.push({
        products_id: cartItem.product.id,
        quantity: cartItem.quantity,
        game_servers_id: cartItem.gameServer?.id,
      })
    }

    // Fait un payment intent pour le client et retourne le client secret
    const data: PaymentIntentResponse = await StripeService.createPaymentIntentStripe(paymentIntentCommands)
    if (!data || !data.clientSecret) return

    // Crée un élément de paiement avec l'apparence de nuit et le client secret
    const appearance: Appearance = { theme: 'night' }
    stripeElements = stripe.elements({
      appearance: appearance,
      clientSecret: data.clientSecret,
    })

    // Crée un élément de paiement avec des options
    const options: StripePaymentElementOptions = {
      business: { name: 'CrzGames' },
      layout: {
        type: 'accordion',
        defaultCollapsed: false,
        radios: true,
        spacedAccordionItems: false,
      },
    }

    // Monte dans le DOM l'élément de paiement
    stripePaymentElement = stripeElements.create('payment', options)
    stripePaymentElement.mount('#payment-element')
  } catch (error) {
    console.error('Error fetching client secret:', error)
  } finally {
    createPaymentIntentInProgress.value = false
  }
}

/**
 * Confirme le paiement de l'intention de paiement
 * @param {Event} event - L'événement de clic
 * @returns {Promise<void>}
 */
const confirmPaymentIntent: (event: Event) => Promise<void> = async (event: Event): Promise<void> => {
  event.preventDefault()
  if (!stripe || !stripeElements || !stripePaymentElement) return

  loading.value = true

  const urlConfirmPayment = import.meta.env.VITE_URL_CONFIRM_PAYMENT
  try {
    await stripe.confirmPayment({
      elements: stripeElements,
      confirmParams: {
        return_url: urlConfirmPayment,
      },
    })
  } catch (error) {
    console.error('Payment confirmation error:', error)
  } finally {
    loading.value = false
  }
}
</script>

<style lang="scss" scoped>
.spinner {
  border: 4px solid rgba(255, 255, 255, 0.3);
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border-top-color: #fff;
  animation: spin 1s ease-in-out infinite;
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
