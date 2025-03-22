<template>
  <div class="container relative mx-auto px-4 py-6 text-white">
    <!-- Titre de la page -->
    <h1 class="mb-4 text-center text-2xl font-bold uppercase md:text-3xl">Payment Confirmation</h1>

    <!-- Section de confirmation de paiement -->
    <div class="rounded-lg bg-gray-800 p-6 text-center shadow-lg">
      <!-- Checkmark SVG -->
      <div class="relative mx-auto mb-4 h-24 w-24">
        <div class="checkmark-circle">
          <svg class="checkmark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
            <circle class="checkmark-circle" cx="26" cy="26" r="25" fill="none" />
            <path class="checkmark-check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8" />
          </svg>
        </div>
      </div>

      <!-- Message pour remercier l'utilisateur, après le paiement -->
      <h2 class="mb-2 text-xl font-semibold">Thank you, {{ authStore?.user?.username }}, for your purchase!</h2>

      <!-- Message de confirmation -->
      <p class="mb-4">Your payment has been successfully processed.</p>

      <!-- Boutons pour continuer les achats ou voir les commandes passées -->
      <div class="mt-4 flex flex-col items-center space-y-4">
        <!-- Bouton pour continuer les achats -->
        <CrzButton to="/shop">
          <CrzIcon name="cart" mode="fill" :width="20" :height="20" />
          <span class="ml-2">Continue Shopping</span>
        </CrzButton>

        <!-- Bouton pour voir les commandes passées -->
        <CrzButton to="/payment-orders">
          <CrzIcon name="list" mode="fill" :width="20" :height="20" />
          <span class="ml-2">View Past Orders</span>
        </CrzButton>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import CrzButton from '@/components/common/core/CrzButton.vue'
import CrzIcon from '@/components/common/ui/CrzIcon.vue'
import { useAuthStore } from '@/stores/auth.store'
import { onMounted } from 'vue'
import { useCartStore } from '@/stores/cart.store'

/* STORES */
const authStore: any = useAuthStore()
const cartStore: any = useCartStore()

/* HOOKS */
/**
 * Hook onMounted
 * @returns {void}
 */
onMounted((): void => {
  /**
   * Supprime le panier après le paiement 
   * et supprime du localStorage
   */
  cartStore.clearCart()
})
</script>

<style lang="scss" scoped>
.container {
  max-width: 700px;
}

.checkmark-circle {
  stroke: #4caf50;
  stroke-width: 2.8;
  stroke-dasharray: 166;
  stroke-dashoffset: 166;
  animation:
    stroke 0.6s cubic-bezier(0.65, 0, 0.45, 1) forwards,
    color 0.6s cubic-bezier(0.65, 0, 0.45, 1) forwards;
}

.checkmark-check {
  stroke: #4caf50;
  stroke-width: 2.8;
  stroke-dasharray: 48;
  stroke-dashoffset: 48;
  animation: stroke 0.6s cubic-bezier(0.65, 0, 0.45, 1) 0.4s forwards;
}

@keyframes stroke {
  to {
    stroke-dashoffset: 0;
  }
}

@keyframes color {
  0% {
    stroke: #4caf50;
  }
  100% {
    stroke: #fff;
  }
}
</style>
