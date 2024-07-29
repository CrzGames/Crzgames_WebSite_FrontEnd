<template>
  <section class="relative min-h-screen px-4 pt-10 sm:px-6 md:px-8" id="support">
    <!-- Page Title -->
    <h1 class="mb-4 text-center text-2xl font-bold uppercase md:text-3xl">Welcome to the Support Center</h1>

    <!-- Text informing the user about the support ticket system -->
    <p class="text-center text-lg">
      To streamline support requests and better serve you, we utilize a support ticket system. <br />
      Each support request is assigned a unique ticket number which you can use to track the progress and responses
      online. <br />
      For your reference, we provide complete archives and a history of all your support requests.
    </p>

    <!-- Create Ticket Button -->
    <div class="flex w-full items-center justify-end">
      <CrzButton to="/support/new">
        <CrzIcon :width="20" :height="20" mode="stroke" name="plus" />
        <span class="ml-2">Create Ticket</span>
      </CrzButton>
    </div>

    <!-- Ticket Table -->
    <TicketTable :tickets="ticketStore.tickets" :load="load" :showFilters="false" :showSearchBar="false" />
  </section>
</template>

<script lang="ts" setup>
import { useTicketStore } from '@/stores/ticket.store'
import TicketTable from '@/components/tables/TicketTable.vue'
import { setMeta } from '@/plugins/crz-seo'
import { onMounted, ref } from 'vue'
import { useReferencialStore } from '@/stores/referencial.store'
import CrzButton from '@/components/common/core/CrzButton.vue'
import CrzIcon from '@/components/common/ui/CrzIcon.vue'
import type { Ref } from 'vue'

/* SEO */
setMeta({
  title: 'Support',
})

/* REFS */
const load: Ref<boolean> = ref(true)

/* STORE */
const ticketStore = useTicketStore()
const referencialStore = useReferencialStore()

/* HOOKS */
/**
 * Fetch referencials and user tickets
 * @returns {Promise<void>}
 */
onMounted(async (): Promise<void> => {
  try {
    await Promise.all([await referencialStore.fetchReferencials(), await ticketStore.fetchUserTicket()])
  } catch (e) {
    console.error(e)
  } finally {
    load.value = false
  }
})
</script>
