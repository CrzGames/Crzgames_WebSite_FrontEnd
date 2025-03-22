<template>
  <!-- Page créer un ticket (côté client) -->
  <div class="relative z-20 mx-auto w-full max-w-[85rem] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
    <div class="mx-auto max-w-2xl lg:max-w-6xl">
      <!-- Titre de la page et description -->
      <div class="text-center">
        <h1 class="text-3xl font-bold text-white sm:text-4xl">Contact support</h1>
        <p class="mt-1 text-gray-400">What can we do for you?</p>
      </div>

      <div class="mt-12 grid gap-6 xl:grid-cols-2 xl:gap-16">
        <!-- Titre de la section et formulaire de création de ticket -->
        <div class="flex flex-col rounded-xl border border-gray-700 bg-slate-900 p-4 sm:p-6 lg:p-8">
          <!-- Titre de la page -->
          <h2 class="mb-8 text-xl font-semibold text-gray-200">Create a ticket</h2>

          <!-- Formulaire de création de ticket -->
          <CreateTicketForm v-if="ticketCategories.length > 0" :ticketCategories="ticketCategories" />

          <!-- Spinner de chargement -->
          <div class="flex min-h-[400px] items-center justify-center" v-else>
            <CrzSpinner />
          </div>
        </div>

        <!-- Contact us -->
        <div class="divide-y divide-gray-800">
          <!-- Icon Block -->
          <div class="flex gap-x-7 py-6">
            <svg
              class="mt-1.5 h-6 w-6 flex-shrink-0 text-gray-200"
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              fill="currentColor"
              viewBox="0 0 16 16"
            >
              <path
                d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V4Zm2-1a1 1 0 0 0-1 1v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1H2Zm13 2.383-4.708 2.825L15 11.105V5.383Zm-.034 6.876-5.64-3.471L8 9.583l-1.326-.795-5.64 3.47A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.741ZM1 11.105l4.708-2.897L1 5.383v5.722Z"
              />
            </svg>
            <div>
              <h3 class="font-semibold text-gray-200">Contact us by email</h3>
              <p class="mt-1 text-sm text-gray-500">If you wish to write us an email instead please use</p>
              <CrzLink class="text-sm" external-link target="_blank" :link="`mailto:${email}`">
                {{ email }}
              </CrzLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { setMeta } from '@/plugins/crz-seo'
import { onMounted, ref } from 'vue'
import TicketCategoryModel from '@/core/models/TicketCategoryModel'
import CreateTicketForm from '@/components/forms/CreateTicketForm.vue'
import CrzLink from '@/components/common/core/CrzLink.vue'
import type { Ref } from 'vue'
import CrzSpinner from '@/components/common/ui/CrzSpinner.vue'
import { useTicketStore } from '@/stores/ticket.store'

/* SEO */
setMeta({
  title: 'Create ticket',
})

/* STORES */
const ticketStore: any = useTicketStore()

/* DATA */
/**
 * Email de contact
 * @type {string}
 */
const email: string = 'support@crzgames.com'

/* REFS */
/**
 * Liste des catégories de tickets
 * @type {Ref<TicketCategoryModel[]>}
 */
const ticketCategories: Ref<TicketCategoryModel[]> = ref([])

/* HOOKS */
/**
 * Fetch referencials and user tickets
 * @returns {Promise<void>}
 */
onMounted(async (): Promise<void> => {
  try {
    ticketCategories.value = await ticketStore.getTicketCategories()
  } catch (error: any) {
    console.error(error)
  }
})
</script>
