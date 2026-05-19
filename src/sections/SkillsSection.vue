<script setup>
import { skills } from '../data/portfolio.js'
</script>

<template>
  <section id="skills" class="bg-canvas-soft border-b border-hairline-cool">
    <div class="max-w-[1280px] mx-auto px-6 py-20 md:py-24">
      <p class="caption text-ink-mute uppercase tracking-widest mb-4">Skills</p>
      <h2 class="display-lg text-ink mb-12">Tools & technologies</h2>

      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div
          v-for="group in skills"
          :key="group.category"
          class="bg-canvas border border-hairline rounded-lg p-8"
        >
          <p class="heading-md text-ink mb-4">{{ group.category }}</p>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="item in group.items"
              :key="item"
              class="micro text-ink-mute bg-hairline-cool px-2.5 py-1 rounded-full"
            >
              {{ item }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
