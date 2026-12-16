<script setup lang="ts">
// Top reading-progress bar + floating back-to-top button.
const progress = ref(0)
const showTop = ref(false)

function onScroll() {
  const h = document.documentElement
  const mx = h.scrollHeight - h.clientHeight
  progress.value = mx > 0 ? (h.scrollTop / mx) * 100 : 0
  showTop.value = h.scrollTop > 600
}
function toTop() {
  scrollTo({ top: 0, behavior: reducedMotion() ? 'auto' : 'smooth' })
}

onMounted(() => {
  addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})
onBeforeUnmount(() => removeEventListener('scroll', onScroll))
</script>

<template>
  <div id="bar" :style="{ width: progress + '%' }" />
  <button id="top" :class="{ show: showTop }" aria-label="Back to top" @click="toTop">
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
  </button>
</template>
