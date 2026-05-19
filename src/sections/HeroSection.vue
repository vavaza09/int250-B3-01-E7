<script setup>
import { ref } from 'vue'
import AppButton from '../components/AppButton.vue'
import { person, about } from '../data/portfolio.js'

const photoError = ref(false)
</script>

<template>
  <section id="about" class="bg-canvas border-b border-hairline-cool">
    <div class="max-w-[1280px] mx-auto px-6 py-20 md:py-28 grid md:grid-cols-2 gap-12 lg:gap-20 items-center">

      <!-- Text column -->
      <div>
        <div class="inline-flex items-center gap-2 micro text-on-primary bg-primary rounded-full px-3 py-1 mb-6">
          <span class="w-1 h-1 rounded-full bg-on-primary"></span>
          Available for work
        </div>

        <h1 class="display-xxl text-ink mb-2">
          Hey, I'm<br />
          <span>{{ person.name }}<span class="text-primary">.</span></span>
        </h1>

        <p class="heading-md text-ink-mute mb-6">{{ person.role }}</p>

        <p
          v-for="(para, i) in about.bio"
          :key="i"
          class="body-lg text-ink-mute"
          :class="{ 'mt-4': i > 0 }"
        >
          {{ para }}
        </p>

        <div class="flex flex-wrap gap-3 mt-8">
          <AppButton :href="`mailto:${person.email}`" variant="primary">
            Get in touch
          </AppButton>
          <AppButton href="#projects" variant="outline">
            View projects
          </AppButton>
        </div>

        <div class="flex gap-4 mt-4">
          <a
            :href="person.github"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-md text-ink-mute hover:text-ink transition-colors underline underline-offset-2"
          >GitHub</a>
          <a
            :href="person.linkedin"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-md text-ink-mute hover:text-ink transition-colors underline underline-offset-2"
          >LinkedIn</a>
        </div>

        <!-- Stats row -->
        <div class="flex gap-8 mt-10 pt-8 border-t border-hairline-cool">
          <div v-for="stat in about.stats" :key="stat.label">
            <p class="display-md text-ink">{{ stat.value }}</p>
            <p class="caption text-ink-mute mt-0.5">{{ stat.label }}</p>
          </div>
        </div>
      </div>

      <!-- Photo column -->
      <div class="flex justify-center md:justify-end">
        <div class="w-72 h-72 md:w-80 md:h-80 lg:w-[400px] lg:h-[400px]">
          <img
            v-if="!photoError"
            :src="person.photo"
            :alt="person.name"
            class="w-full h-full object-cover rounded-2xl shadow-level-2"
            @error="photoError = true"
          />
          <!-- Initials placeholder shown when photo.jpg is not yet provided -->
          <div
            v-else
            class="w-full h-full rounded-2xl bg-canvas-night flex flex-col items-center justify-center shadow-level-2 gap-3"
          >
            <span class="display-xl text-primary select-none font-medium">
              {{ person.name.charAt(0) }}
            </span>
            <p class="caption text-ink-faint">Add photo.jpg to /public</p>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>
