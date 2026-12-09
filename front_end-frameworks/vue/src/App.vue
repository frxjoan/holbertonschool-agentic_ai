<script setup>
import Header from './components/layout/Header.vue'
import Footer from './components/layout/Footer.vue'

import Hero from './components/sections/Hero.vue'
import About from './components/sections/About.vue'
import Features from './components/sections/Features.vue'
import Insights from './components/sections/Insights.vue'
import Contact from './components/sections/Contact.vue'
</script>

<template>
  <div
    id="top"
    class="min-h-screen bg-slate-950 text-slate-50"
  >
    <a
      class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-slate-950 focus:px-4 focus:py-2 focus:text-sm focus:text-slate-50 focus-visible:outline-2 focus-visible:outline-violet-300"
      href="#main-content"
    >
      Skip to content
    </a>
    
    <Header />
    <main id="main-content" tabindex="-1">
      <Hero />
      <About />
      <Features />
      <Insights />
      <Contact />
    </main>

    <Footer />
  </div>
</template>
