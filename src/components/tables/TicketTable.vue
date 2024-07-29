<template>
  <div
    v-if="props.showFilters"
    style="
      display: flex;
      justify-content: center;
      align-items: center;
      margin-bottom: 10px;
      padding: 15px;
      background-color: #1e293b;
      border-radius: 8px;
    "
  >
    <div
      style="
        background-color: #0f172a;
        padding: 10px;
        border-radius: 8px;
        display: inline-flex;
        gap: 20px;
        align-items: center;
      "
    >
      <div>
        <label for="status-select" style="color: #c2c2c2; margin-right: 10px">Status:</label>
        <select
          id="status-select"
          v-model="selectedStatus"
          style="
            background-color: #1e2229;
            color: white;
            border: 1px solid #343b48;
            padding: 5px 10px;
            border-radius: 4px;
          "
        >
          <option value="">All Statuses</option>
          <option value="Open">Open</option>
          <option value="Pending">Pending</option>
          <option value="Closed">Closed</option>
        </select>
      </div>
      <div>
        <label for="sort-select" style="color: #c2c2c2; margin-right: 10px">Sort by:</label>
        <select
          id="sort-select"
          v-model="selectedSortOrder"
          style="
            background-color: #1e2229;
            color: white;
            border: 1px solid #343b48;
            padding: 5px 10px;
            border-radius: 4px;
          "
        >
          <option value="desc">Most Recent First</option>
          <option value="asc">Oldest First</option>
        </select>
      </div>
    </div>
  </div>

  <CrzTable
    v-if="props.tickets"
    :showSearchBar="props.showSearchBar"
    :load="props.load"
    :items="filteredTickets"
    :fields="fields"
    :searchTerms="searchTerms"
    @update:searchTerms="updateSearchTerms"
  >
    <template #id="{ item }">
      <CrzLink :link="{ name: ticketRoute, params: { id: item.id } }"> #{{ item.id }} </CrzLink>
    </template>

    <template #ticket_statuses_id="{ item }">
      <TicketStatusBadge v-if="item.status" :status="item.status.name" />
    </template>

    <template #username="{ item }">
      {{ item.user.username }}
    </template>

    <template #email="{ item }">
      {{ item.user.email }}
    </template>
  </CrzTable>
</template>

<script lang="ts" setup>
import { onMounted, PropType, ref, Ref, watch } from 'vue'
import TicketModel from '@/core/models/TicketModel'
import TicketStatusBadge from '@/components/support/TicketStatusBadge.vue'
import { dateToStr } from '@/core/utils/dateUtils'
import { computed } from 'vue'
import { useAuthStore } from '@/stores/auth.store'
import CrzLink from '@/components/common/core/CrzLink.vue'
import CrzTable from '@/components/common/core/CrzTable.vue'
import { useRoute } from 'vue-router'
import type { RouteLocationNormalizedLoaded } from 'vue-router'
import type { ComputedRef } from 'vue'
import { useTicketStore } from '@/stores/ticket.store'

/* PROPS */
const props = defineProps({
  tickets: {
    type: Array as PropType<TicketModel[]>,
    required: true,
  },
  load: {
    type: Boolean,
    default: false,
  },
  showFilters: {
    type: Boolean,
    default: true,
  },
  showSearchBar: {
    type: Boolean,
    default: true,
  },
})

/* REFS */
const searchTerms: Ref<string | undefined> = ref('')
const filteredTickets: Ref<TicketModel[]> = ref([])
const selectedStatus: Ref<string> = ref('')
const selectedSortOrder: Ref<string> = ref('desc') // 'desc' pour les plus récents en premier, 'asc' pour les plus anciens en premier

/* COMPUTED */
const ticketRoute: ComputedRef<'support-ticket' | 'dashboard/support-ticket'> = computed(() => {
  const route: RouteLocationNormalizedLoaded = useRoute()
  const authStore = useAuthStore()
  const userIsSupport: boolean | undefined = authStore.user?.isSupport

  // Vérifier si l'utilisateur est sur la route /support
  if (route.path === '/support') {
    return 'support-ticket'
  }

  // Logique existante pour d'autres routes
  if (userIsSupport) {
    return 'dashboard/support-ticket'
  } else {
    return 'support-ticket'
  }
})

/*DATAS*/
const fields = [
  {
    key: 'id',
    label: 'Ticket Number',
  },
  {
    key: 'ticket_statuses_id',
    label: 'Status',
  },
  {
    key: 'username',
    label: 'Username',
  },
  {
    key: 'email',
    label: 'Email',
  },
  {
    key: 'category.name',
    label: 'Category',
  },
  {
    key: 'created_at',
    label: 'Creation Date',
    formatValue: (value: string) => {
      return dateToStr(value)
    },
  },
]

/* STORE */
const ticketStore = useTicketStore()

/* HOOKS */
onMounted(async (): Promise<void> => {
  const route: RouteLocationNormalizedLoaded = useRoute()

  // Vérifier si l'utilisateur est sur la route /dashboard/support
  if (route.path === '/dashboard/support') {
    await ticketStore.fetchTickets()
  } else {
    await ticketStore.fetchUserTicket()
  }

  // Initialisation des tickets filtrés
  filteredTickets.value = props.tickets

  // Filtrage des tickets
  filterTicketsByEmailAndUsername()
})

/* METHODS */
const updateSearchTerms: (value: string) => void = (value: string): void => {
  searchTerms.value = value
  filterTicketsByEmailAndUsername()
}

// Méthode pour filtrer les ticket par email et username
const filterTicketsByEmailAndUsername: () => void = (): void => {
  let tempFiltered: TicketModel[] = props.tickets

  if (searchTerms.value) {
    const searchTermLower: string = searchTerms.value.toLowerCase()
    tempFiltered = tempFiltered.filter(
      (ticket: TicketModel) =>
        ticket.user.username.toLowerCase().includes(searchTermLower) ||
        ticket.user.email.toLowerCase().includes(searchTermLower),
    )
  }

  if (selectedStatus.value) {
    tempFiltered = tempFiltered.filter((ticket: TicketModel) => ticket?.status?.name === selectedStatus.value)
  }

  // Tri des tickets selon la date de création
  tempFiltered.sort((a: TicketModel, b: TicketModel): number => {
    if (selectedSortOrder.value === 'desc') {
      // @ts-ignore
      return new Date(b.created_at) - new Date(a.created_at)
    } else {
      // @ts-ignore
      return new Date(a.created_at) - new Date(b.created_at)
    }
  })

  filteredTickets.value = tempFiltered
}

/* WATCHERS */
// Mise à jour du filtrage lors du changement de statut ou d'ordre de tri
watch([selectedStatus, selectedSortOrder], filterTicketsByEmailAndUsername)
</script>
