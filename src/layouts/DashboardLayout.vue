<template>
  <div class="flex min-h-screen flex-col text-white">
    <!-- Sidebar Toggle -->
    <DashboardNavbar @update:open="openSidebar = !openSidebar" />
    <DashboardSidebar v-model:open="openSidebar" @update:open="openSidebar = $event" />

    <!-- Content -->
    <main class="flex flex-1 bg-gray-800">
      <div class="relative w-full lg:ml-64">
        <div v-if="useAppStore().pending" class="absolute left-1/2 top-1/2">
          <CrzSpinner />
        </div>

        <div v-show="!useAppStore().pending">
          <router-view />
        </div>
      </div>
    </main>
  </div>
</template>

<script lang="ts" setup>
import DashboardNavbar from '@/components/dashboard/navigations/DashboardNavbar.vue'
import DashboardSidebar from '@/components/dashboard/navigations/DashboardSidebar.vue'
import { ref } from 'vue'
import { useAppStore } from '@/stores/app.store'
import { useReferencialStore } from '@/stores/referencial.store'
import CrzSpinner from '@/components/common/ui/CrzSpinner.vue'
import type { Ref } from 'vue'

/* REFS */
const openSidebar: Ref<boolean> = ref(false)

/* STORES */
useReferencialStore().fetchReferencials()
</script>
