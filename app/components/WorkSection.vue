<script setup lang="ts">
import { PROJECTS } from '~/data/site'

const skill = useSkill()
const cards = ref<HTMLElement[]>([])

// Highlight cards that use the selected tech-stack skill and dim the rest.
// classList is used (not :class) so the reveal classes added by the motion plugin are never overwritten.
watch(skill, (k) => {
  cards.value.forEach((el) => {
    const proj = PROJECTS.find(p => p.id === el.dataset.id)
    const hit = !!k && !!proj?.k.includes(k)
    el.classList.toggle('hit', hit)
    el.classList.toggle('dim', !!k && !hit)
  })
})
</script>

<template>
  <section id="work">
    <div class="wrap">
      <div class="eye">Selected work</div>
      <h2><span class="u">Live projects I have built for real clients</span>.</h2>
      <p class="sub">Three live websites you can open and try, followed by case studies from my employer roles.</p>
      <div class="feats">
        <article v-for="p in PROJECTS" :key="p.id" ref="cards" class="card feat" :data-id="p.id">
          <div>
            <div class="num">{{ p.num }}</div>
            <h3>{{ p.title }}</h3>
            <p class="kind">{{ p.kind }}</p>
            <dl>
              <template v-for="d in p.dl" :key="d.dt">
                <dt>{{ d.dt }}</dt>
                <dd :class="{ res: d.res }">{{ d.dd }}</dd>
              </template>
            </dl>
            <div v-if="p.links" class="acts">
              <a
                v-for="l in p.links"
                :key="l.href"
                class="btn sm"
                :class="{ p: l.primary }"
                :href="l.href"
                target="_blank"
                rel="noopener"
              >{{ l.label }}</a>
            </div>
          </div>
          <div>
            <ul><li v-for="b in p.bullets" :key="b">{{ b }}</li></ul>
            <div class="tags"><span v-for="t in p.tags" :key="t" class="tag">{{ t }}</span></div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
