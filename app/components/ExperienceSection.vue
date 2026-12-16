<script setup lang="ts">
const total = durLabel(careerMonths())
const houzeo = durLabel(monthsSince('2023-07-01')) + ' and counting'
</script>

<template>
  <section id="experience">
    <div class="wrap">
      <div class="eye">Experience</div>
      <h2><span class="u">Professional work shaped by shipping and iteration</span>.</h2>
      <p class="total">Total professional experience: <b>{{ total }}</b>. Click a role to expand it.</p>
      <div class="tl">
        <details open>
          <summary><span><b>Sr. Software Engineer (Sr. Full Stack Developer), Houzeo</b><small>Jul 2023 to present &middot; Thane, Maharashtra</small></span></summary>
          <div class="bd">
            <p>Building and scaling the platform behind online home listings, seller dashboards and related services. I own features end to end, from requirements and architecture to release and production support.</p>
            <ul>
              <li>Design and build full stack features with Vue.js, Nuxt.js, Node.js, REST APIs and SQL databases</li>
              <li>Build and optimise REST APIs and database queries, reducing page and API load time by 12%</li>
              <li>Develop business analytics features: dashboards, reports and tracking for listings, user activity, conversions and revenue</li>
            </ul>
            <div><b>Tech:</b> Vue.js, Nuxt.js, JavaScript, TypeScript, Node.js, REST APIs, MySQL and SQL, HTML5, CSS3, Bootstrap, Git, CI/CD, AWS</div>
            <div><b>Duration:</b> <span>{{ houzeo }}</span></div>
          </div>
        </details>
        <details>
          <summary><span><b>Jr. Software Developer, Acquaint Softtech</b><small>Feb 2022 to Jul 2023 &middot; Ahmedabad, Gujarat</small></span></summary>
          <div class="bd">
            <p>Built web applications for international clients at a service-based IT company, using Laravel, MySQL, jQuery and Bootstrap. I worked directly with clients on requirements, progress updates and feedback.</p>
            <div><b>Key project: Tmbrella, an e-commerce management platform</b></div>
            <ul>
              <li>Built product management, inventory tracking and stock update features across sales platforms</li>
              <li>Developed the admin panel with Filament, delivering dashboards, CRUD modules, filters and reports faster</li>
              <li>Designed MySQL tables and optimised queries for products, orders and inventory</li>
            </ul>
            <div><b>Tech:</b> Laravel, PHP, Filament, MySQL, jQuery, JavaScript, Bootstrap, HTML5, CSS3, REST APIs, Git</div>
          </div>
        </details>
        <details>
          <summary><span><b>Jr. Laravel Developer, LTTRBX Technolabs</b><small>Sep 2021 to Feb 2022 &middot; Ahmedabad, Gujarat</small></span></summary>
          <div class="bd">
            <p>Built and maintained Laravel web applications for client projects under senior developer guidance.</p>
            <div><b>Key project: Playwink, a multi-tenant sports turf booking platform</b></div>
            <ul>
              <li>Worked on a multi-tenant architecture where each club or turf owner manages its own turfs, pricing, timings and bookings</li>
              <li>Built slot booking: turf and sport selection, availability, booking and cancellation, and double-booking prevention</li>
              <li>Developed admin and club dashboards, MySQL tables and queries, and responsive Bootstrap and jQuery interfaces</li>
            </ul>
            <div><b>Tech:</b> Laravel, PHP, MySQL, Bootstrap, HTML5, CSS3, jQuery, REST APIs, Git</div>
          </div>
        </details>
        <details>
          <summary><span><b>Jr. Developer and Laravel Trainee, WebCreta Technologies</b><small>Mar 2021 to Aug 2021 &middot; Gandhinagar, Gujarat</small></span></summary>
          <div class="bd">
            <div><b>Jr. Developer:</b> Jun to Aug 2021</div>
            <div><b>Laravel Trainee:</b> Mar to Jun 2021</div>
            <div><b>Focus:</b> Laravel development</div>
          </div>
        </details>
      </div>
    </div>
  </section>
</template>
