<template>
  <div class="toggle-container">
    <label class="switch">
      <input type="checkbox" :checked="checked" @change="handleToggle($event)" />
      <span class="slider round"></span>
    </label>
    <span>{{ label }}</span>
  </div>
</template>

<script setup lang="ts">
import { defineProps, ref, watchEffect } from 'vue'
import type { Ref } from 'vue'

const props = defineProps({
  modelValue: Boolean,
  label: String,
})

const checked: Ref<boolean> = ref(props.modelValue)

watchEffect(() => {
  checked.value = props.modelValue
})

const emit = defineEmits(['update:modelValue'])

const handleToggle = (event: any): void => {
  emit('update:modelValue', event.target.checked)
}
</script>

<style scoped>
.switch {
  position: relative;
  display: inline-block;
  width: 60px;
  height: 34px;
}

.switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #ccc;
  transition: 0.4s;
  border-radius: 34px;
}

.slider:before {
  position: absolute;
  content: '';
  height: 26px;
  width: 26px;
  left: 4px;
  bottom: 4px;
  background-color: white;
  transition: 0.4s;
  border-radius: 50%;
}

input:checked + .slider {
  background-color: rgb(224, 161, 0);
}

input:focus + .slider {
  box-shadow: 0 0 1px #2196f3;
}

input:checked + .slider:before {
  transform: translateX(26px);
}

.toggle-container {
  display: flex;
  align-items: center;
  gap: 10px;
}
</style>
