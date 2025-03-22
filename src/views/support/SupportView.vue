<template>
  <section class="relative min-h-screen px-4 pt-10 sm:px-6 md:px-8" id="support">
    <!-- Titre de la page -->
    <h1 class="mb-4 text-center text-2xl font-bold uppercase md:text-3xl">Welcome to the Support Center</h1>

    <!-- Informations concernant le support -->
    <p class="text-center text-lg">
      To streamline support requests and better serve you, we utilize a support ticket system. <br />
      Each support request is assigned a unique ticket number which you can use to track the progress and responses
      online. <br />
      For your reference, we provide complete archives and a history of all your support requests.
    </p>

    <!-- Le bouton pour créer un ticket -->
    <div class="flex w-full items-center justify-end">
      <CrzButton to="/support/new">
        <CrzIcon :width="20" :height="20" mode="stroke" name="plus" />
        <span class="ml-2">Create Ticket</span>
      </CrzButton>
    </div>

    <!-- La liste des tickets de l'utilisateur actuellement connecté -->
    <TicketTable :showFilters="true" :showSearchBar="false" :showUsername="false" :showEmail="false" />
  </section>
</template>

<script lang="ts" setup>
import TicketTable from '@/components/tables/TicketTable.vue'
import { setMeta } from '@/plugins/crz-seo'
import CrzButton from '@/components/common/core/CrzButton.vue'
import CrzIcon from '@/components/common/ui/CrzIcon.vue'

/* SEO */
setMeta({
  title: 'Support',
})
</script>
