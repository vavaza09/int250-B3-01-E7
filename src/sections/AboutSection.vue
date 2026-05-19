<script setup>
import { person, about, skills } from '../data/portfolio.js'
</script>

<template>
  <section id="about" class="bg-canvas-soft border-b border-hairline-cool">
    <div class="max-w-[1280px] mx-auto px-6 py-20 md:py-24 grid md:grid-cols-2 gap-12 lg:gap-20 items-start">
      <!-- Left: bio -->
      <div>
        <p class="caption text-ink-mute uppercase tracking-widest mb-4">About</p>
        <h2 class="display-lg text-ink mb-6">Hey, I'm {{ person.name }}.</h2>
        <p
          v-for="(para, i) in about.bio"
          :key="i"
          class="body-lg text-ink-mute"
          :class="{ 'mt-4': i > 0 }"
        >
          {{ para }}
        </p>

        <div class="flex gap-4 mt-8">
          <a
            :href="person.github"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-md text-ink-mute hover:text-ink transition-colors underline underline-offset-2"
          >
            GitHub
          </a>
          <a
            :href="person.linkedin"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-md text-ink-mute hover:text-ink transition-colors underline underline-offset-2"
          >
            LinkedIn
          </a>
        </div>
      </div>

      <!-- Right: dark stat cards -->
      <div class="flex flex-col gap-4">
        <div
          v-for="stat in about.stats"
          :key="stat.label"
          class="bg-canvas-night rounded-lg px-8 py-6 flex items-center justify-between"
        >
          <p class="heading-md text-on-dark">{{ stat.label }}</p>
          <p class="display-lg text-primary">{{ stat.value }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
