<template>
  <Form v-slot="{ meta }" @submit="createTicket">
    <div class="grid gap-4">
      <!-- Selecteur de catégorie des tickets -->
      <SelectTicketCategory
        class="flex-1"
        :ticketCategories="props.ticketCategories"
        @update:selectedCategory="onSelectCategory"
      />

      <!-- Input du sujet du ticket -->
      <CrzInput
        class="flex-1"
        v-model:value="ticket.subject"
        label="Subject"
        id="subject"
        rules="required"
        placeholder="Payment problem - Order SeaTyrants"
      />

      <!-- Input de la description du ticket -->
      <div>
        <CrzInput
          v-model:value="ticket.description"
          label="Description"
          :rows="4"
          id="description"
          rules="required"
          placeholder="Tell us your problem in detail. The more specific you are, the faster we can help you."
        />
      </div>
    </div>

    <!-- Bouton de soumission du formulaire -->
    <div class="mt-4 grid">
      <CrzButton :disabled="!meta.valid" :load="load" type="submit"> Send </CrzButton>
    </div>

    <!-- Explication concernant le temps de réponse -->
    <div class="mt-3 text-center">
      <p class="text-sm text-gray-500">We'll get back to you in 1-2 business days.</p>
    </div>
  </Form>
</template>

<script lang="ts" setup>
import { Form } from 'vee-validate'
import { onMounted, ref } from 'vue'
import type { PropType, Ref } from 'vue'
import type { newTicketCommand } from '@/core/models/TicketModel'
import SelectTicketCategory from '@/components/inputs/SelectTicketCategory.vue'
import TicketCategoryModel from '@/core/models/TicketCategoryModel'
import CrzButton from '@/components/common/core/CrzButton.vue'
import CrzInput from '@/components/common/core/CrzInput.vue'
import { useTicketStore } from '@/stores/ticket.store'
import { useRouter } from 'vue-router'
import { notify } from '@/plugins/notyf'
import type { Router } from 'vue-router'

/* DATA */
/**
 * L'instance du router
 * @type {Router}
 */
const router: Router = useRouter()

/* TYPES */
/**
 * Les props du composant
 * @type {object} Props
 * @property {TicketCategoryModel[]} ticketCategories - Les catégories de tickets
 */
type Props = {
  ticketCategories: TicketCategoryModel[]
}

/* PROPS */
const props: Props = defineProps({
  ticketCategories: {
    type: Array as PropType<TicketCategoryModel[]>,
    default: () => [],
  },
})

/* REFS */
/**
 * Booléen indiquant si le formulaire est en cours de chargement
 * @type {Ref<boolean>}
 */
const load: Ref<boolean> = ref(false)

/**
 * Le ticket en cours de création
 * @type {Ref<newTicketCommand>}
 */
const ticket: Ref<newTicketCommand> = ref({
  subject: '',
  description: '',
  categoryId: 0,
})

/* HOOKS */
/**
 * hook onMounted
 * @return {void}
 */
onMounted((): void => {
  ticket.value.categoryId = props.ticketCategories[0].id
})

/* METHODS */
/**
 * Méthode appelée lors de la sélection d'une catégorie
 * @param {TicketCategoryModel} category - La catégorie sélectionnée
 * @return {void}
 */
const onSelectCategory: (category: TicketCategoryModel) => void = (category: TicketCategoryModel): void => {
  ticket.value.categoryId = category.id
}

/**
 * Méthode appelée lors de la soumission du formulaire
 * @return {Promise<void>}
 */
const createTicket: () => Promise<void> = async (): Promise<void> => {
  load.value = true

  try {
    await useTicketStore().createTicket(ticket.value)
    await router.push({ name: 'support' })
  } catch {
    notify.error('Error creating ticket')
  } finally {
    load.value = false
  }
}
</script>
