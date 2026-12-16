<script setup lang="ts">
import { NAV } from '~/data/site'

const active = ref('home')
const dark = ref(true) // icon shows ☀ until the real theme is known on the client

// ---- theme (stored under the same key as the original page) ----
function effective() {
  const a = document.documentElement.getAttribute('data-theme')
  return a || (matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light')
}
function setTheme(v: string) {
  const r = document.documentElement
  v === 'auto' ? r.removeAttribute('data-theme') : r.setAttribute('data-theme', v)
  dark.value = effective() === 'dark' || v === 'midnight'
}
function toggleTheme() {
  const n = effective() === 'dark' ? 'light' : 'dark'
  setTheme(n)
  try { localStorage.setItem('theme2', n) } catch {}
}

// ---- active nav pill follows scroll ----
function onScroll() {
  const y = scrollY + 120
  let cur = 'home'
  NAV.forEach(({ id }) => {
    const e = document.getElementById(id)
    if (e && e.offsetTop <= y) cur = id
  })
  active.value = cur
}

onMounted(() => {
  let saved = 'auto'
  try { saved = localStorage.getItem('theme2') || 'auto' } catch {}
  setTheme(saved)
  addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})
onBeforeUnmount(() => removeEventListener('scroll', onScroll))
</script>

<template>
  <header class="nav">
    <div class="wrap">
      <a class="logo" href="#home" aria-label="Home">BP<i>.</i></a>
      <nav class="pillnav" aria-label="Primary">
        <a v-for="n in NAV" :key="n.id" :href="'#' + n.id" :class="{ on: active === n.id }">{{ n.label }}</a>
      </nav>
      <div class="nr">
        <button class="ico" aria-label="Switch colour theme" @click="toggleTheme">{{ dark ? '☀' : '☾' }}</button>
        <a class="btn p sm" href="#contact">Hire me</a>
      </div>
    </div>
  </header>
</template>
