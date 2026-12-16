<script setup lang="ts">
import { SITE, ROLES } from '~/data/site'

const years = careerYears()
const role = ref('')

// Brand glyphs (24x24, filled). Email is drawn as a stroked envelope in the template.
const ICONS: Record<string, string> = {
  LinkedIn: 'M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zm1.78 13.02H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z',
  GitHub: 'M12 .3a12 12 0 0 0-3.8 23.38c.6.11.82-.26.82-.58v-2.04c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .1-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.62-5.48 5.92.43.36.81 1.1.81 2.22v3.29c0 .32.21.69.82.57A12 12 0 0 0 12 .3',
  Upwork: 'M18.56 13.16c-1.1 0-2.13-.47-3.07-1.23l.23-1.08v-.04c.21-1.14.85-3.06 2.84-3.06a2.7 2.7 0 0 1 0 5.41zm0-8.14c-2.54 0-4.51 1.65-5.31 4.37-1.22-1.84-2.15-4.04-2.69-5.9H7.83v7.11a2.55 2.55 0 0 1-5.09 0V3.49H0v7.11a5.29 5.29 0 0 0 5.28 5.3 5.29 5.29 0 0 0 5.28-5.3v-1.19c.53 1.11 1.18 2.23 1.97 3.22l-1.67 7.87h2.8l1.21-5.71c1.06.68 2.29 1.11 3.69 1.11a5.45 5.45 0 0 0 0-10.89z',
}

const social = computed(() => {
  const s: [string, string][] = [['LinkedIn', SITE.linkedin], ['GitHub', SITE.github], ['Upwork', SITE.upwork], ['Email', mailto()], ['Book a call', SITE.calendly]]
  return s.filter(([, href]) => href)
})

// Typewriter: types a role, pauses, deletes, moves to the next.
let timer: ReturnType<typeof setTimeout> | undefined
onMounted(() => {
  if (reducedMotion()) { role.value = ROLES[0]!; return }
  let ri = 0, ci = 0, del = false
  const tick = () => {
    const w = ROLES[ri]!
    ci += del ? -1 : 1
    role.value = w.slice(0, ci)
    let t = del ? 30 : 65
    if (!del && ci === w.length) { del = true; t = 1400 }
    else if (del && ci === 0) { del = false; ri = (ri + 1) % ROLES.length; t = 300 }
    timer = setTimeout(tick, t)
  }
  tick()
})
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <section id="home" class="hero">
    <i class="blob a" /><i class="blob b" />
    <div class="wrap">
      <div class="hg">
        <div>
          <div class="avail">Available for new projects</div>
          <h1><span><b>Bhavin</b></span><span><b>Panchal</b></span></h1>
          <p class="title">Sr. Full Stack Developer</p>
          <p class="rolebar" aria-hidden="true">{{ role }}</p>
          <p class="lead">I build and scale web apps from database to UI, with Vue.js, Nuxt.js, Node.js and Laravel.</p>
          <div class="cta">
            <a
              class="btn p"
              :href="SITE.upwork || '#contact'"
              v-bind="SITE.upwork ? { target: '_blank', rel: 'noopener' } : {}"
            >Hire me &#8599;</a>
            <a class="btn" href="#work">See my work</a>
          </div>
          <p class="line">Worked with Houzeo, Acquaint Softtech, LTTRBX Technolabs and WebCreta Technologies</p>
          <div class="soc">
            <a
              v-for="[label, href] in social"
              :key="label"
              :href="href"
              :class="{ ico: ICONS[label] || label === 'Email' }"
              :aria-label="label"
              :title="label"
              v-bind="href.startsWith('mailto') ? {} : { target: '_blank', rel: 'noopener' }"
            >
              <svg v-if="ICONS[label]" viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path :d="ICONS[label]" /></svg>
              <svg v-else-if="label === 'Email'" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>
              <template v-else>{{ label }}</template>
            </a>
            <span>Mumbai - India</span>
          </div>
        </div>

        <div class="av" aria-hidden="true">
          <div class="ring" />
          <i class="orb" />
          <div class="disc"><DevCartoon /></div>
          <div class="chip">Mumbai - India</div>
        </div>
      </div>

      <div class="stats">
        <div><i class="si" aria-hidden="true">💼</i><b><span :data-count="years">{{ years }}</span>+</b><span>years of experience</span></div>
        <div><i class="si" aria-hidden="true">🚀</i><b><span data-count="15">15</span>+</b><span>projects delivered</span></div>
        <div><i class="si" aria-hidden="true">🤝</i><b><span data-count="5">5</span></b><span>repeat clients</span></div>
        <div><i class="si" aria-hidden="true">⚡</i><b>24h</b><span>maximum reply time</span></div>
      </div>
    </div>
  </section>
</template>
