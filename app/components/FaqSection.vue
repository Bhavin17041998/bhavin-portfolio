<script setup lang="ts">
import { FAQ } from '~/data/site'
</script>

<template>
  <section id="faq">
    <div class="wrap">
      <div class="eye">FAQ</div>
      <h2><span class="u">Questions clients usually ask</span>.</h2>
      <p class="sub" style="margin-bottom:24px">Quick answers before we talk.</p>
      <div class="faq fgrid">
        <div v-for="f in FAQ" :key="f.q" class="fq">
          <h3>{{ f.q }}</h3>
          <p>{{ f.a }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
