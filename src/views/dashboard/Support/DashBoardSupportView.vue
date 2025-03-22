<template>
  <div class="px-4 sm:px-6 md:px-8">
    <TicketTable />
  </div>
</template>

<script lang="ts" setup>
import TicketTable from '@/components/tables/TicketTable.vue'
import { setMeta } from '@/plugins/crz-seo'

/* SEO */
setMeta({
  title: `Dashboard Support`,
})
</script>
