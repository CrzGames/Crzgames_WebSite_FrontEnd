<template>
  <Form v-slot="{ meta }" @submit="createTicket">
    <div class="grid gap-4">
      <SelectTicketCategory
        class="flex-1"
        :ticketCategories="props.ticketCategories"
        @update:selectedCategory="onSelectCategory"
      />

      <CrzInput
        class="flex-1"
        v-model:value="ticketValues.subject"
        label="Subject"
        id="subject"
        rules="required"
        placeholder="Payment problem - Order SeaTyrants"
      />

      <div>
        <CrzInput
          v-model:value="ticketValues.description"
          label="Description"
          :rows="4"
          id="description"
          rules="required"
          placeholder="Tell us your problem in detail. The more specific you are, the faster we can help you."
        />
      </div>
    </div>
    <!-- End Grid -->

    <div class="mt-4 grid">
      <CrzButton :disabled="!meta.valid" :load="load" type="submit"> Send </CrzButton>
    </div>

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

/*HOOKS*/
const router: Router = useRouter()

/* PROPS */
const props = defineProps({
  ticketCategories: {
    type: Array as PropType<TicketCategoryModel[]>,
    default: () => [],
  },
})

/* REFS */
const load: Ref<boolean> = ref(false)
const ticketValues: Ref<newTicketCommand> = ref({
  subject: '',
  description: '',
  categoryId: 0,
})

/* METHODS */
const onSelectCategory: (category: TicketCategoryModel) => void = (category: TicketCategoryModel): void => {
  ticketValues.value.categoryId = category.id
}

const createTicket: () => Promise<void> = async (): Promise<void> => {
  load.value = true

  try {
    await useTicketStore().createTicket(ticketValues.value)
    await router.push({ name: 'support' })
  } catch {
    notify.error('Error creating ticket')
  } finally {
    load.value = false
  }
}

/* HOOKS */
onMounted((): void => {
  ticketValues.value.categoryId = props.ticketCategories[0].id
})
</script>
