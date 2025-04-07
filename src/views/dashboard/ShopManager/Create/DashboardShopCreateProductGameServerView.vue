<template>
  <div class="mx-auto max-w-4xl p-5">
    <!-- Titre de la page -->
    <h2 class="mb-6 text-center text-2xl font-bold">Create New Product Game Server</h2>

    <!-- Formulaire de création d'un produit de serveur de jeu -->
    <form @submit.prevent="handleSubmit">
      <!-- Label + Champ de saisie pour choisir le produit -->
      <label class="mb-4">
        <span class="text-white">Select Product *</span>
        <select
          v-model="productGameServerData.products_id"
          required
          class="relative flex h-12 w-full items-center justify-center rounded-md border-2 bg-zinc-900 pl-3 text-white placeholder:text-zinc-600 focus:border-white"
        >
          <option v-for="product in products" :value="product.id" :key="product.id">
            {{ product.name }}
          </option>
        </select>
      </label>

      <div class="mt-4"></div>

      <!-- Label + Champ de saisie pour choisir le serveur de jeu -->
      <label class="mb-4">
        <span class="text-white">Select Game Server *</span>
        <select
          required
          v-model="productGameServerData.game_servers_id"
          class="relative flex h-12 w-full items-center justify-center rounded-md border-2 bg-zinc-900 pl-3 text-white placeholder:text-zinc-600 focus:border-white"
        >
          <option v-for="gameServer in gameServers" :value="gameServer.id" :key="gameServer.id">
            {{ gameServer.name }}
          </option>
        </select>
      </label>

      <!-- Bouton de soumission du formulaire -->
      <CrzButton type="submit" class="mt-4">
        <CrzIcon :width="20" :height="20" mode="stroke" name="plus" />
        <span class="ml-2 text-center">Create a Product Game Server</span>
      </CrzButton>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import CrzButton from '@/components/common/core/CrzButton.vue'
import { ProductService } from '@/core/services/ProductService'
import type { Ref } from 'vue'
import { notify } from '@/plugins/notyf'
import CrzIcon from '@/components/common/ui/CrzIcon.vue'
import ProductModel from '@/core/models/ProductModel'
import { ProductGameServerCommand, ProductGameServerService } from '@/core/services/ProductGameServerService'
import GameServerModel from '@/core/models/GameServerModel'
import { GameServerService } from '@/core/services/GameServerService'

/* REFS */
/**
 * Permet de stocker les données d'un produit de serveur de jeu
 * @type {Ref<ProductGameServerCommand>}
 */
const productGameServerData: Ref<ProductGameServerCommand> = ref({
  products_id: 0,
  game_servers_id: 0,
})

/**
 * Permet de stocker les données de tous les produits
 * @type {Ref<ProductGameServerCommand>}
 */
const products: Ref<ProductModel[]> = ref([])

/**
 * Permet de stocker les données de tous les serveurs de jeu
 * @type {Ref<ProductGameServerCommand>}
 */
const gameServers: Ref<GameServerModel[]> = ref([])

/* HOOK */
/**
 * hook Onmounted
 * @returns {Promise<void>}
 */
onMounted(async (): Promise<void> => {
  // Get all products
  products.value = await ProductService.getAllProducts()

  // Get all game servers
  gameServers.value = await GameServerService.getAllGameServers()
})

/* METHOD */
/**
 * Fonction pour gérer la soumission du formulaire de création d'un produit de serveur de jeu
 * @returns {Promise<void>}
 */
const handleSubmit: () => Promise<void> = async (): Promise<void> => {
  try {
    await ProductGameServerService.createProductGameServer(productGameServerData.value)
    notify.success('Product Game Server created successfully')
  } catch (error) {
    console.error('Error creating product game server', error)
    notify.error('Error creating product game server')
  }
}
</script>
