<script setup>
import { ref } from 'vue'
import AppButton from '../components/AppButton.vue'
import { person } from '../data/portfolio.js'

const name = ref('')
const email = ref('')
const message = ref('')
const sent = ref(false)

function handleSubmit() {
  // mailto fallback — no backend required
  const subject = encodeURIComponent(`Portfolio contact from ${name.value}`)
  const body = encodeURIComponent(`Name: ${name.value}\nEmail: ${email.value}\n\n${message.value}`)
  window.location.href = `mailto:${person.email}?subject=${subject}&body=${body}`
  sent.value = true
}
</script>

<template>
  <section id="contact" class="bg-canvas">
    <div class="max-w-[1280px] mx-auto px-6 py-20 md:py-28">
      <!-- Section header -->
      <div class="max-w-lg mb-12">
        <p class="caption text-ink-mute uppercase tracking-widest mb-4">Contact</p>
        <h2 class="display-lg text-ink mb-4">Let's work together.</h2>
        <p class="body-lg text-ink-mute">
          Have a project in mind or want to explore working together? Drop me a message.
        </p>
      </div>

      <div class="grid md:grid-cols-2 gap-12 lg:gap-20 items-start">
        <!-- Form -->
        <form v-if="!sent" class="flex flex-col gap-4" @submit.prevent="handleSubmit">
          <div class="flex flex-col gap-1.5">
            <label class="caption text-ink-mute" for="contact-name">Name</label>
            <input
              id="contact-name"
              v-model="name"
              type="text"
              required
              placeholder="Your name"
              class="bg-canvas text-ink body-md rounded-sm border border-hairline px-3 py-2 focus:outline-none focus:border-ink-mute transition-colors placeholder:text-ink-faint"
            />
          </div>

          <div class="flex flex-col gap-1.5">
            <label class="caption text-ink-mute" for="contact-email">Email</label>
            <input
              id="contact-email"
              v-model="email"
              type="email"
              required
              placeholder="you@example.com"
              class="bg-canvas text-ink body-md rounded-sm border border-hairline px-3 py-2 focus:outline-none focus:border-ink-mute transition-colors placeholder:text-ink-faint"
            />
          </div>

          <div class="flex flex-col gap-1.5">
            <label class="caption text-ink-mute" for="contact-message">Message</label>
            <textarea
              id="contact-message"
              v-model="message"
              required
              rows="5"
              placeholder="Tell me about your project…"
              class="bg-canvas text-ink body-md rounded-sm border border-hairline px-3 py-2 focus:outline-none focus:border-ink-mute transition-colors placeholder:text-ink-faint resize-none"
            ></textarea>
          </div>

          <AppButton type="submit" variant="primary" class="self-start">
            Send message
          </AppButton>
        </form>

        <!-- Sent state -->
        <div v-else class="bg-canvas-soft border border-hairline rounded-lg p-8">
          <p class="heading-md text-ink mb-2">Thanks!</p>
          <p class="body-md text-ink-mute">Your email client should have opened. I'll reply as soon as I can.</p>
        </div>

        <!-- Contact details panel -->
        <div class="bg-canvas-night rounded-lg p-8 flex flex-col gap-6">
          <div>
            <p class="caption text-ink-faint mb-1">Email</p>
            <a
              :href="`mailto:${person.email}`"
              class="heading-md text-on-dark hover:text-primary transition-colors"
            >
              {{ person.email }}
            </a>
          </div>

          <div class="border-t border-white/10 pt-6 flex flex-col gap-4">
            <a
              :href="person.github"
              target="_blank"
              rel="noopener noreferrer"
              class="flex items-center gap-3 btn-md text-ink-faint hover:text-on-dark transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
              </svg>
              GitHub
            </a>
            <a
              :href="person.linkedin"
              target="_blank"
              rel="noopener noreferrer"
              class="flex items-center gap-3 btn-md text-ink-faint hover:text-on-dark transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
