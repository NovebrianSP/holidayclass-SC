<script setup>
import { MapPin, Phone, Mail } from 'lucide-vue-next'
import { contact } from '@/data/data'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="bg-emerald-950 py-10 text-emerald-50">
    <div class="mx-auto grid max-w-6xl gap-8 px-4 md:grid-cols-2">
      <div>
        <img
          src="/images/logo-hore-full.webp"
          alt="HORE: Happy, Outstanding, Ready to Explore"
          width="480"
          height="543"
          loading="lazy"
          class="mb-3 h-24 w-auto rounded-xl bg-white p-2"
        />
        <p class="text-lg font-bold">Bimbel Hore</p>
        <p class="mt-1 text-sm text-emerald-200">Holiday Class: English, Content Creator, dan Robotic.</p>
      </div>
      <ul class="space-y-2 text-sm">
        <li class="flex gap-2">
          <MapPin class="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />{{ contact.address }}
        </li>
        <li v-if="contact.phone" class="flex gap-2">
          <Phone class="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />{{ contact.phone }}
        </li>
        <li v-if="contact.email" class="flex gap-2">
          <Mail class="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />{{ contact.email }}
        </li>
        <li v-if="contact.socials.length" class="flex flex-wrap gap-x-4 pt-1">
          <a
            v-for="s in contact.socials"
            :key="s.url"
            :href="s.url"
            target="_blank"
            rel="noopener"
            class="underline underline-offset-2 hover:text-white"
          >
            {{ s.label }}
          </a>
        </li>
      </ul>
    </div>
    <p class="mx-auto mt-8 max-w-6xl px-4 text-xs text-emerald-300">
      © {{ year }} Yayasan Smart Cendekia. Seluruh hak cipta dilindungi.
    </p>
  </footer>
</template>