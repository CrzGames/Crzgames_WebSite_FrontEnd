<template>
  <div class="mt-4 flex items-center justify-center">
    <div class="flex flex-col items-center justify-center text-center">
      <h1 class="mb-4 text-4xl font-bold">Maintenance WebSite</h1>
      <p class="mb-4">
        Current status:
        <span :class="websiteMaintenance ? 'text-red-500' : 'text-green-500'">{{
          websiteMaintenance ? 'Under Maintenance' : 'Operational'
        }}</span>
      </p>
      <CrzToggle v-model="websiteMaintenance" @change="updateMaintenanceStatus" />
    </div>
  </div>
</template>

<script lang="ts" setup>
import CrzToggle from '@/components/inputs/CrzToggle.vue'
import { onMounted, ref, type Ref } from 'vue'
import { MaintenanceWebSiteResponse, MaintenanceWebSiteService } from '@/core/services/MaintenanceWebSiteService'

/* REFS */
const websiteMaintenance: Ref<boolean> = ref(false)

/* METHODS */
const updateMaintenanceStatus = async (): Promise<void> => {
  await MaintenanceWebSiteService.updateIsMaintenance(websiteMaintenance.value)
}

/* HOOKS */
onMounted(async (): Promise<void> => {
  const response: MaintenanceWebSiteResponse = await MaintenanceWebSiteService.isMaintenance()
  websiteMaintenance.value = response.is_maintenance
})
</script>
