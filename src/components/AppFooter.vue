<script setup>
import { person } from '../data/portfolio.js'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-hairline-cool bg-canvas">
    <div class="max-w-[1280px] mx-auto px-6 py-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
      <div>
        <p class="heading-md text-ink flex items-center gap-1">
          {{ person.name }}
          <span class="w-1.5 h-1.5 rounded-full bg-primary mb-0.5 ml-0.5"></span>
        </p>
        <p class="caption text-ink-mute mt-1">{{ person.role }}</p>
      </div>

      <div class="flex items-center gap-6">
        <a :href="person.github" target="_blank" rel="noopener noreferrer" class="caption text-ink-mute hover:text-ink transition-colors">
          GitHub
        </a>
        <a :href="person.linkedin" target="_blank" rel="noopener noreferrer" class="caption text-ink-mute hover:text-ink transition-colors">
          LinkedIn
        </a>
        <a :href="`mailto:${person.email}`" class="caption text-ink-mute hover:text-ink transition-colors">
          Email
        </a>
      </div>

      <p class="caption text-ink-faint">
        &copy; {{ year }} {{ person.name }}
      </p>
    </div>
  </footer>
</template>
