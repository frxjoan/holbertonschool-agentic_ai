<script setup>
import { ref } from 'vue'
import { Menu, X } from 'lucide-vue-next'

import Brand from '../ui/Brand.vue'
import Button from '../ui/Button.vue'
import NavigationLinks from './NavigationLinks.vue'

const headerLinks = [
  { label: 'About', href: '#about-section' },
  { label: 'Features', href: '#features-section' },
  { label: 'Insights', href: '#insights-section' },
  { label: 'Contact', href: '#contact-section' },
]

const isMobileMenuOpen = ref(false)

function toggleMenu() {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

function closeMenu() {
  isMobileMenuOpen.value = false
}
</script>

<template>
  <header class="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/80 py-1 backdrop-blur">
    <div class="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-2">
      <Brand />

      <div class="flex items-center gap-3 md:gap-8">
        <nav
          class="hidden md:block"
          aria-label="Primary navigation"
        >
          <NavigationLinks
            :links="headerLinks"
            class-name="flex items-center gap-8 text-xs text-slate-400"
          />
        </nav>

        <Button
          variant="header"
          href="https://www.holbertonschool.fr/rejoindre-lhippocamp"
        >
          Enroll now
        </Button>

        <button
          type="button"
          class="grid size-10 place-items-center rounded-md border border-slate-800 text-slate-300 transition-colors hover:bg-slate-900 hover:text-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300 md:hidden"
          aria-controls="mobile-primary-navigation"
          :aria-expanded="isMobileMenuOpen"
          :aria-label="isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'"
          @click="toggleMenu"
        >
          <X
            v-if="isMobileMenuOpen"
            class="size-5"
            aria-hidden="true"
          />
          <Menu
            v-else
            class="size-5"
            aria-hidden="true"
          />
        </button>
      </div>
    </div>

    <nav
      id="mobile-primary-navigation"
      aria-label="Primary navigation"
      class="border-t border-slate-800 px-6 py-3 md:hidden"
      :class="isMobileMenuOpen ? 'block' : 'hidden'"
    >
      <NavigationLinks
        :links="headerLinks"
        class-name="flex flex-col gap-1 text-sm text-slate-300"
        @navigate="closeMenu"
      />
    </nav>
  </header>
</template>
