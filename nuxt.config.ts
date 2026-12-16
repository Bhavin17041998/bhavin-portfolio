// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  // Server-only SMTP settings for the contact form. Set them with NUXT_SMTP_* env vars (see .env.example).
  runtimeConfig: {
    smtpHost: 'smtp.gmail.com',
    smtpPort: '465',
    smtpUser: '',
    smtpPass: '',
    contactTo: '', // inbox that receives enquiries; defaults to smtpUser
  },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Bhavin Panchal | Sr. Full Stack Developer (Vue.js, Nuxt.js, Node.js, Laravel)',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'Freelance portfolio of a Sr. full stack developer working with Vue.js, Nuxt.js, Node.js, Laravel and React. Case studies, services, process, experience, tech stack, FAQ and contact.',
        },
      ],
      script: [
        {
          // Runs before first paint: enables reveal animations and applies the saved theme (no flash).
          innerHTML:
            "document.documentElement.classList.add('js');try{var t=localStorage.getItem('theme2');if(t&&t!=='auto')document.documentElement.setAttribute('data-theme',t)}catch(e){}",
          tagPosition: 'head',
        },
      ],
    },
  },
})
