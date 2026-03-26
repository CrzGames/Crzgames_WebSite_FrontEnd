<template>
  <div class="relative z-10 max-w-[1800px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
    <!-- Card -->
    <div class="flex flex-col">
      <div class="-m-1.5 overflow-x-auto">
        <div class="inline-block min-w-full p-1.5 align-middle">
          <div class="overflow-hidden rounded-xl border border-gray-700 bg-slate-900 shadow-sm">
            <!-- Header -->
            <div
              v-if="props.searchTerms !== null && props.showSearchBar"
              class="grid gap-3 border-b border-gray-700 bg-slate-800 px-6 py-4 md:flex md:items-center md:justify-between"
            >
              <!-- Input -->
              <div class="w-full">
                <CrzSearchBar :value="props.searchTerms" @update:value="$emit('update:searchTerms', $event)" />
              </div>
              <!-- End Input -->
            </div>
            <!-- End Header -->
            <!-- Table -->
            <table class="min-w-full divide-y divide-gray-700">
              <thead class="bg-slate-800">
                <tr>
                  <th
                    scope="col"
                    v-for="(field, i) in props.fields"
                    :key="`head-${i}-${field.key}`"
                    class="px-6 py-3 text-left"
                    :class="[
                      field.cellsClasses ? field.cellsClasses : null,
                      field.orderBy ? 'cursor-pointer hover:opacity-95' : null,
                    ]"
                  >
                    <div class="flex items-center gap-x-2">
                      <span class="text-xs font-semibold uppercase tracking-wide text-gray-200">
                        {{ field.label }}
                      </span>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody v-if="props.items?.length && !props.load" class="divide-y divide-gray-700">
                <tr v-for="(item, i) in props.items" :key="`row-${i}-${item.id}`" @click="$emit('click', item.id)">
                  <!-- cells -->
                  <template v-for="field in props.fields">
                    <td
                      v-if="field"
                      :key="`cell-${i}-${field.key}`"
                      :style="field.setTdStyle ? field.setTdStyle(item) : undefined"
                      :class="field.cellsClasses ? field.cellsClasses : null"
                      class="h-px w-px whitespace-nowrap"
                    >
                      <div class="px-6 py-3">
                        <span class="text-sm text-gray-400">
                          <!-- Custom slot -->
                          <template v-if="hasSlot(field.key)">
                            <slot :name="field.key" :item="item" />
                          </template>

                          <!-- Default content -->
                          <template v-else>
                            <span :style="field.cellStyle">
                              {{
                                field.formatValue
                                  ? field.formatValue(getValue(item, field.key))
                                  : getValue(item, field.key)
                              }}
                            </span>
                          </template>
                        </span>
                      </div>
                    </td>
                  </template>
                </tr>
              </tbody>
              <tbody v-else class="divide-gray-70 divide-y">
                <tr class="text-center">
                  <td v-if="props.load" colspan="5" class="py-8">
                    <CrzSpinner />
                  </td>
                  <td v-else colspan="5" class="py-8">It looks like you don't have any résults.</td>
                </tr>
              </tbody>
            </table>
            <!-- End Table -->
            <!-- Footer -->
            <div class="grid gap-3 border-t border-gray-700 px-6 py-4 md:flex md:items-center md:justify-between">
              <div class="max-w-sm space-y-3">
                <select
                  class="block w-full rounded-md border-gray-700 bg-slate-900 px-3 py-2 pr-9 text-sm text-gray-400 focus:border-blue-500"
                >
                  <option>10</option>
                  <option>25</option>
                  <option>50</option>
                  <option selected>100</option>
                  <option>150</option>
                  <option>200</option>
                </select>
              </div>

              <div>
                <div class="inline-flex gap-x-2">
                  <button
                    type="button"
                    class="inline-flex items-center justify-center gap-2 rounded-md border border-gray-700 bg-slate-900 px-3 py-2 align-middle text-sm font-medium text-gray-400 shadow-sm transition-all hover:bg-slate-800 hover:text-white focus:outline-none"
                  >
                    <svg
                      class="h-3 w-3"
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      fill="currentColor"
                      viewBox="0 0 16 16"
                    >
                      <path
                        fill-rule="evenodd"
                        d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z"
                      />
                    </svg>
                    Prev
                  </button>

                  <button
                    type="button"
                    class="inline-flex items-center justify-center gap-2 rounded-md border border-gray-700 bg-slate-900 px-3 py-2 align-middle text-sm font-medium text-gray-400 shadow-sm transition-all hover:bg-slate-800 hover:text-white focus:outline-none"
                  >
                    Next
                    <svg
                      class="h-3 w-3"
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      fill="currentColor"
                      viewBox="0 0 16 16"
                    >
                      <path
                        fill-rule="evenodd"
                        d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
            <!-- End Footer -->
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { PropType } from 'vue'
import { useSlots } from 'vue'
import { getValueWithPath } from '@/core/utils/arrayUtils'
import CrzSpinner from '@/components/common/ui/CrzSpinner.vue'
import CrzSearchBar from '@/components/common/inputs/CrzSearchBar.vue'

type Item = Record<string, any>

export type TableField = {
  key: string
  label: string
  cellsClasses?: string
  orderBy?: string
  cellStyle?: string
  formatValue?: (value: string) => string
  editUrl?: (item: Object) => string | null
  setTdStyle?: (item: Object) => string
}

/* PROPS */
const props = defineProps({
  fields: { type: Array as PropType<Array<TableField>>, required: true },
  items: { type: Array as PropType<Array<Item>>, required: true },
  load: { type: Boolean, default: false },
  searchTerms: { type: String, default: null },
  showSearchBar: { type: Boolean, default: true },
})

/* METHODS */
const slots = useSlots()
const hasSlot = (name: string | number): boolean => {
  return !!slots[name]
}

const getValueWithPath = <T,>(item: T, path: string) => {
  let value: any = item
  const keys = path.split('.')
  for (const key of keys) {
    if (!value) {
      value = {}
    }
    value = value[key]
  }
  return value?.toString()
}

const getValue = (item: Record<string, any>, path: string) => {
  /* Function to loop through the field object and retrieve a value with path */
  return getValueWithPath(item, path)
}
</script>
