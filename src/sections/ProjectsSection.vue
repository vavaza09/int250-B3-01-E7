<script setup>
import ProjectCard from '../components/ProjectCard.vue'
import { projects } from '../data/portfolio.js'
</script>

<template>
  <section id="projects" class="bg-canvas border-b border-hairline-cool">
    <div class="max-w-[1280px] mx-auto px-6 py-20 md:py-24">
      <!-- Header -->
      <div class="mb-12">
        <p class="caption text-ink-mute uppercase tracking-widest mb-4">Work</p>
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <h2 class="display-lg text-ink max-w-sm">Selected projects</h2>
          <p class="body-md text-ink-mute max-w-xs">
            A mix of side projects and professional work — things I built or shipped end-to-end.
          </p>
        </div>
      </div>

      <!-- Grid -->
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <ProjectCard v-for="project in projects" :key="project.name" :project="project" />
      </div>
    </div>
  </section>
</template>
