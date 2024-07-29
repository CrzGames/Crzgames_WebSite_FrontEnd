<template>
  <div class="px-4 sm:px-6 md:px-8">
    <TicketTable :tickets="ticketStore.tickets" />
  </div>
</template>

<script lang="ts" setup>
import { useTicketStore } from '@/stores/ticket.store'
import TicketTable from '@/components/tables/TicketTable.vue'
import { setMeta } from '@/plugins/crz-seo'
import { onMounted } from 'vue'

/* STORE */
const ticketStore = useTicketStore()

/* HOOKS */
onMounted(async (): Promise<void> => {
  await ticketStore.fetchTickets()
})

/* SEO */
setMeta({
  title: `Dashboard Support`,
})
</script>
