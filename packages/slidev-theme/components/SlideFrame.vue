<script setup>
import { computed, useId, unref } from 'vue';
import { slideDecoration, patterns, slideGeometry } from '@rizzello/viane-core';
import { useSlideContext } from '@slidev/client';
const props = defineProps({
  kind: { type: String, default: 'default' },
  brand: { type: String, default: '' },
  pattern: { type: Array, default: () => patterns.mosaic },
});
const { $page, $nav, $frontmatter } = useSlideContext();
const id = 'viane-' + useId().replace(/[^a-zA-Z0-9_-]/g, '');
const mark = computed(() => unref($frontmatter)?.mark || props.pattern);
const decoration = computed(() => slideDecoration({ id, pattern: mark.value }));
const domain = computed(() => unref($frontmatter)?.brand || props.brand || 'rizzello.dev');
const count = computed(() => Math.max(1, Number(unref(unref($nav)?.total)) || 1));
const page = computed(() => Number($page.value ?? $page) || 1);
const progress = computed(() => Math.min(1, page.value / count.value));
const num = (n) => String(n).padStart(2, '0');
</script>
<template>
  <div class="slidev-layout viane-slide" :class="'viane-slide--' + kind">
    <svg
      class="viane-slide-decoration"
      :viewBox="`0 0 ${slideGeometry.width} ${slideGeometry.height}`"
      aria-hidden="true"
      v-html="decoration"
    />
    <div class="viane-slide-content"><slot /></div>
    <footer class="viane-slide-footer">
      <div class="viane-slide-footer-text">
        <span>{{ domain }}</span><span :aria-label="`Slide ${page} of ${count}`"
          >{{ num(page) }} / {{ num(count) }}</span
        >
      </div>
      <div class="viane-slide-track" aria-hidden="true">
        <div class="viane-slide-progress" :style="{ width: `${progress * 100}%` }" />
      </div>
    </footer>
  </div>
</template>
