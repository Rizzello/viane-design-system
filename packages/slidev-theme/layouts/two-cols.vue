<script setup>
import SlideFrame from '../components/SlideFrame.vue';
</script>
<template>
  <SlideFrame kind="two-cols"
    ><slot />
    <div class="viane-slide-cols">
      <div><slot name="left" /></div>
      <div><slot name="right" /></div></div
  ></SlideFrame>
</template>
