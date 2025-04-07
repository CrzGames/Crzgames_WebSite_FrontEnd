<template>
  <!-- Cette div est un séparateur qui affiche une ligne horizontale avec du texte au milieu -->
  <div class="separator flex w-full items-center" :class="{ empty: !text }">
    {{ props.text }}
  </div>
</template>

<script lang="ts" setup>
/*PROPS*/
const props = defineProps({
  text: { type: String, default: null },
})
</script>

<style lang="scss" scoped>
$border_color: #7c7c7c;

.separator::before,
.separator::after {
  content: '';
  flex: 1;
  border-bottom: 2px solid $border_color;
}

.separator:not(.empty)::before {
  margin-right: 16px;
}

.separator:not(.empty)::after {
  margin-left: 16px;
}
</style>
