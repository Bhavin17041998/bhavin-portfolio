<script setup lang="ts">
import { PROCESS } from '~/data/site'
</script>

<template>
  <section id="process">
    <div class="wrap">
      <div class="eye">Development process</div>
      <h2><span class="u">A clear path from idea to production</span>.</h2>
      <p class="sub">A practical delivery flow designed for clarity and collaboration, including what I need from you at each step.</p>
      <ol class="proc">
        <li v-for="p in PROCESS" :key="p.title">
          <span class="emo" :class="p.cls" aria-hidden="true">{{ p.emo }}</span>
          <h3>{{ p.title }}</h3>
          <p>{{ p.text }}</p>
          <div class="you"><b>You:</b> {{ p.you }}</div>
        </li>
      </ol>
    </div>
  </section>
</template>
