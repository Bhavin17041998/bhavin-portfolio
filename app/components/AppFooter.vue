<script setup lang="ts">
import { NAV, SITE } from '~/data/site'
</script>

<template>
  <footer class="ft">
    <div class="wrap">
      <div class="ftop">
        <div class="fcta">
          <h3>Let's build something reliable together.</h3>
          <p>Tell me about your project. I reply within 24 hours.</p>
          <a class="btn p" href="#contact">Hire me &#8599;</a>
        </div>
        <div class="fcol">
          <h4>Menu</h4>
          <a v-for="n in NAV" :key="n.id" :href="'#' + n.id">{{ n.label }}</a>
        </div>
        <div class="fcol">
          <h4>Connect</h4>
          <a :href="'mailto:' + SITE.email">Email</a>
          <a :href="SITE.linkedin" target="_blank" rel="noopener">LinkedIn</a>
          <a :href="SITE.github" target="_blank" rel="noopener">GitHub</a>
          <a v-if="SITE.upwork" :href="SITE.upwork" target="_blank" rel="noopener">Upwork</a>
        </div>
      </div>
      <div class="fbig" aria-hidden="true">Bhavin Panchal</div>
      <div class="fbot">
        <span>&copy; 2026 Bhavin Panchal &middot; Mumbai - India</span>
        <a class="bt" href="#home">
          <span>Back to top</span>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
        </a>
      </div>
    </div>
  </footer>
</template>
