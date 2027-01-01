<script setup>
import { computed } from 'vue';
const props = defineProps({ type: { type: String, default: 'note' }, title: String });
const labels = {
  info: 'Information',
  success: 'Success',
  warning: 'Warning',
  danger: 'Danger',
  note: 'Note',
};
const icons = { info: 'ⓘ', success: '✓', warning: '⚠', danger: '!', note: '▤' };
const label = computed(() => props.title || labels[props.type] || labels.note);
</script>
<template>
  <aside class="viane-callout" :class="type" :aria-label="label">
    <div class="viane-callout-title">
      <span aria-hidden="true">{{ icons[type] || icons.note }}</span>{{ label }}
    </div>
    <slot />
  </aside>
</template>
