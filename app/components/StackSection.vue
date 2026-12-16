<script setup lang="ts">
import { STACK, PROJECTS, ALSO_WORKED } from '~/data/site'

const skill = useSkill()
const msg = ref('')

// Same key derivation as the original: "Vue.js" -> "vue", "HTML5" -> "html", "Git and GitHub" -> "git".
const keyOf = (t: string) =>
  t.toLowerCase().replace(/\.js$/, '').replace(/\d+$/, '').replace(/ and github$/, '').trim()

function pick(label: string) {
  const k = keyOf(label)
  if (skill.value === k) { skill.value = null; msg.value = ''; return }
  skill.value = k
  const n = PROJECTS.filter(p => p.k.includes(k)).length
  msg.value = n
    ? `${label}: used in ${n} project${n > 1 ? 's' : ''} in Selected work (highlighted).`
    : `${label}: not in the projects shown yet. Ask me about other work using it.`
}
</script>

<template>
  <section id="stack">
    <div class="wrap">
      <div class="eye">Technology stack</div>
      <h2><span class="u">A practical toolkit for product development</span>.</h2>
      <p class="sub">The tools I use most, without proficiency scores. Highlighted tags are my daily drivers. Click a skill to see which projects used it.</p>
      <div class="skillmsg" aria-live="polite">{{ msg }}</div>
      <div v-for="row in STACK" :key="row.title" class="stackrow">
        <h3>{{ row.title }}</h3>
        <div class="tags">
          <span
            v-for="[label, core] in row.tags"
            :key="label"
            class="tag"
            :class="{ core: !!core, on: skill === keyOf(label) }"
            :data-k="keyOf(label)"
            role="button"
            tabindex="0"
            @click="pick(label)"
            @keydown.enter.space.prevent="pick(label)"
          >{{ label }}</span>
        </div>
      </div>
      <p class="also2"><b>Also worked with:</b> {{ ALSO_WORKED }}</p>
    </div>
  </section>
</template>
