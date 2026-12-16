<script setup lang="ts">
import { SERVICES } from '~/data/site'

const need = useNeed()

// "Start a project": preselect the service in the contact form, scroll there, focus the name field.
function start(svc: string) {
  need.value = svc
  document.getElementById('contact')?.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth' })
  document.getElementById('cn')?.focus({ preventScroll: true })
}
</script>

<template>
  <section id="services">
    <div class="wrap">
      <div class="eye">Freelance services</div>
      <h2><span class="u">Digital solutions, built around you</span>.</h2>
      <p class="sub">From concept to production, with clear scope and typical timelines.</p>
      <div class="grid svc">
        <div v-for="(s, i) in SERVICES" :key="s.title" class="card">
          <div class="num">0{{ i + 1 }}</div>
          <span class="emo" :class="s.cls" aria-hidden="true">{{ s.emo }}</span>
          <h3>{{ s.title }}</h3>
          <div class="meta">{{ s.meta }}</div>
          <p>{{ s.text }}</p>
          <ul><li v-for="it in s.items" :key="it">{{ it }}</li></ul>
          <button class="btn sm go" @click="start(s.svc)">Start a project</button>
        </div>
      </div>
    </div>
  </section>
</template>
