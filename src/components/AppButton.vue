<script setup>
defineProps({
  variant: {
    type: String,
    default: 'primary',
    // 'primary' | 'outline' | 'on-dark'
  },
  href: String,
  tag: {
    type: String,
    default: 'button',
  },
})
</script>

<template>
  <component
    :is="href ? 'a' : tag"
    :href="href"
    :target="href?.startsWith('http') ? '_blank' : undefined"
    :rel="href?.startsWith('http') ? 'noopener noreferrer' : undefined"
    class="inline-flex items-center gap-2 btn-md rounded-sm px-4 py-2 transition-colors duration-150 cursor-pointer"
    :class="{
      'bg-primary text-on-primary hover:bg-primary-deep': variant === 'primary',
      'bg-canvas text-ink border border-hairline-strong hover:border-ink-mute': variant === 'outline',
      'bg-canvas-night text-on-dark hover:bg-canvas-night-soft border border-transparent': variant === 'on-dark',
    }"
  >
    <slot />
  </component>
</template>
