<script setup>
import { ref } from 'vue'
import AppButton from './AppButton.vue'
import { navLinks, person } from '../data/portfolio.js'

const menuOpen = ref(false)
</script>

<template>
  <header class="sticky top-0 z-50 bg-canvas border-b border-hairline-cool">
    <nav class="max-w-[1280px] mx-auto px-6 flex items-center justify-between h-14">
      <!-- Wordmark -->
      <a href="#" class="heading-md text-ink flex items-center gap-1">
        {{ person.name }}
        <span class="w-1.5 h-1.5 rounded-full bg-primary mb-0.5 ml-0.5"></span>
      </a>

      <!-- Desktop nav -->
      <ul class="hidden md:flex items-center gap-8">
        <li v-for="link in navLinks" :key="link.href">
          <a
            :href="link.href"
            class="body-md text-ink-mute hover:text-ink transition-colors duration-150"
          >
            {{ link.label }}
          </a>
        </li>
      </ul>

      <!-- Desktop CTA -->
      <div class="hidden md:flex items-center gap-3">
        <AppButton :href="`mailto:${person.email}`" variant="primary">
          Hire me
        </AppButton>
      </div>

      <!-- Mobile hamburger -->
      <button
        class="md:hidden flex flex-col gap-1.5 p-1"
        aria-label="Toggle menu"
        @click="menuOpen = !menuOpen"
      >
        <span
          class="block w-5 h-px bg-ink transition-transform duration-200"
          :class="{ 'translate-y-2 rotate-45': menuOpen }"
        ></span>
        <span
          class="block w-5 h-px bg-ink transition-opacity duration-200"
          :class="{ 'opacity-0': menuOpen }"
        ></span>
        <span
          class="block w-5 h-px bg-ink transition-transform duration-200"
          :class="{ '-translate-y-2 -rotate-45': menuOpen }"
        ></span>
      </button>
    </nav>

    <!-- Mobile drawer -->
    <div
      v-if="menuOpen"
      class="md:hidden bg-canvas border-t border-hairline-cool px-6 py-4 flex flex-col gap-4"
    >
      <a
        v-for="link in navLinks"
        :key="link.href"
        :href="link.href"
        class="body-md text-ink-mute"
        @click="menuOpen = false"
      >
        {{ link.label }}
      </a>
      <AppButton :href="`mailto:${person.email}`" variant="primary" class="self-start">
        Hire me
      </AppButton>
    </div>
  </header>
</template>
