<script setup lang="ts">
import { SITE, CONTACT_OPTIONS } from '~/data/site'

const need = useNeed()
const name = ref('')
const email = ref('')
const timeline = ref(CONTACT_OPTIONS.timeline[0]!)
const notes = ref<string[]>([])
const message = ref('')

const website = ref('') // honeypot, hidden from people

// The form posts to /api/contact, which emails it. If that fails, the message is
// shown with an email / LinkedIn fallback so the enquiry is never lost.
type Status = 'idle' | 'sending' | 'sent' | 'error'
const status = ref<Status>('idle')
const errorMsg = ref('')
const fallback = ref('')
const out = ref<HTMLTextAreaElement | null>(null)
const copyMsg = ref('')
const mailLink = mailto()

const mailBody = computed(() =>
  fallback.value
    ? 'mailto:' + SITE.email + '?subject=' + encodeURIComponent('Project enquiry') + '&body=' + encodeURIComponent(fallback.value)
    : '',
)

async function submit() {
  if (status.value === 'sending') return
  status.value = 'sending'
  errorMsg.value = ''
  fallback.value = ''
  try {
    await $fetch('/api/contact', {
      method: 'POST',
      body: {
        name: name.value,
        email: email.value,
        need: need.value,
        timeline: timeline.value,
        notes: notes.value,
        message: message.value,
        website: website.value,
      },
    })
    status.value = 'sent'
    name.value = ''; email.value = ''; message.value = ''; notes.value = []
  } catch (e: any) {
    status.value = 'error'
    errorMsg.value = e?.data?.statusMessage || e?.statusMessage || 'Something went wrong.'
    fallback.value =
      `Hi Bhavin,\n\nI am ${name.value.trim()} (${email.value.trim()}).\nWhat I need: ${need.value}\nTimeline: ${timeline.value}` +
      (notes.value.length ? `\nNotes: ${notes.value.join(', ')}` : '') +
      `\n\n${message.value.trim()}\n`
    await nextTick(); out.value?.select()
  }
}

async function copyEmail() {
  try { await navigator.clipboard.writeText(SITE.email); copyMsg.value = 'Email copied.' }
  catch { copyMsg.value = 'Copy this: ' + SITE.email }
}
</script>

<template>
  <section id="contact">
    <div class="wrap">
      <div class="eye">Hire me</div>
      <h2><span class="u">Let's discuss your project</span>.</h2>
      <p class="sub">Tell me what you need. I reply within 24 hours with questions and a rough plan.</p>
      <div class="cg">
        <form class="cf box" autocomplete="off" @submit.prevent="submit">
          <div class="row">
            <label>Your name<input id="cn" v-model="name" placeholder="Jane Smith" required></label>
            <label>Your email<input v-model="email" type="email" placeholder="jane@company.com" required></label>
          </div>
          <div class="fld">
            <span class="fl">What do you need?</span>
            <div class="chips">
              <button
                v-for="o in CONTACT_OPTIONS.need"
                :key="o"
                type="button"
                :class="{ on: need === o }"
                :aria-pressed="need === o"
                @click="need = o"
              >{{ o }}</button>
            </div>
          </div>
          <div class="fld">
            <span class="fl">Timeline</span>
            <div class="chips">
              <button
                v-for="o in CONTACT_OPTIONS.timeline"
                :key="o"
                type="button"
                :class="{ on: timeline === o }"
                :aria-pressed="timeline === o"
                @click="timeline = o"
              >{{ o }}</button>
            </div>
          </div>
          <div class="fld">
            <span class="fl">Good to know (tick what applies)</span>
            <div class="chips ck">
              <label v-for="[value, label] in CONTACT_OPTIONS.notes" :key="value">
                <input v-model="notes" type="checkbox" :value="value"><span>{{ label }}</span>
              </label>
            </div>
          </div>
          <label>Tell me about your project<textarea v-model="message" rows="5" placeholder="What are you building, who is it for, and what does success look like?" required /></label>
          <input v-model="website" name="website" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
          <button class="btn p send" type="submit" :disabled="status === 'sending'">
            {{ status === 'sending' ? 'Sending…' : 'Send message' }}
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </button>
          <div class="cs" aria-live="polite">
            <template v-if="status === 'sent'">
              Thanks! Your message has been sent. I'll reply within 24 hours.
            </template>
            <template v-else-if="status === 'error'">
              {{ errorMsg }} You can send it to me by <a :href="mailBody">email</a> or on <a :href="SITE.linkedin" target="_blank" rel="noopener">LinkedIn</a> instead:
              <textarea ref="out" readonly rows="7" :value="fallback" />
            </template>
          </div>
        </form>

        <div class="side">
          <div class="box dc">
            <h3>Prefer to reach out directly?</h3>
            <div class="cc">
              <span class="ic"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg></span>
              <span class="tx"><small>Email</small><b id="em">{{ SITE.email }}</b></span>
              <button class="btn sm" type="button" @click="copyEmail">Copy</button>
            </div>
            <a class="cc lk" :href="SITE.linkedin" target="_blank" rel="noopener">
              <span class="ic">in</span><span class="tx"><small>LinkedIn</small><b>Open profile</b></span><span class="ar">&#8599;</span>
            </a>
            <a class="cc lk" :href="SITE.github" target="_blank" rel="noopener">
              <span class="ic">&lt;/&gt;</span><span class="tx"><small>GitHub</small><b>Bhavin17041998</b></span><span class="ar">&#8599;</span>
            </a>
            <a v-if="SITE.upwork" class="cc lk" :href="SITE.upwork" target="_blank" rel="noopener">
              <span class="ic">Up</span><span class="tx"><small>Upwork</small><b>Open profile</b></span><span class="ar">&#8599;</span>
            </a>
            <a v-if="SITE.calendly" class="cc lk" :href="SITE.calendly" target="_blank" rel="noopener">
              <span class="ic"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></svg></span>
              <span class="tx"><small>Book a call</small><b>Pick a time</b></span><span class="ar">&#8599;</span>
            </a>
            <div class="pills"><span><i />Replies within 24 hours</span><span>Mumbai - India (IST)</span></div>
            <div style="margin-top:16px"><a class="btn p sm" :href="mailLink">Open in email app</a></div>
            <div class="cs">{{ copyMsg }}</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
