<script setup>
import { ref } from 'vue'
import { Menu, X } from 'lucide-vue-next'
import { Button } from '@/components/ui/button'
import { navLinks } from '@/data/data'

const open = ref(false)
const close = () => (open.value = false)
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-emerald-900/10 bg-white/90 backdrop-blur">
    <nav class="mx-auto flex h-16 max-w-6xl items-center justify-between px-4" aria-label="Navigasi utama">
      <a href="#beranda" class="flex items-center" aria-label="HORE, kembali ke beranda" @click="close">
        <img
          src="/images/logo-hore.webp"
          alt="HORE: Happy, Outstanding, Ready to Explore"
          width="360"
          height="324"
          class="h-12 w-auto"
        />
      </a>

      <ul class="hidden items-center gap-6 md:flex">
        <li v-for="link in navLinks" :key="link.target">
          <a :href="`#${link.target}`" class="text-sm font-medium text-slate-700 hover:text-emerald-700">
            {{ link.label }}
          </a>
        </li>
      </ul>

      <div class="flex items-center gap-2">
        <!-- <Button as-child class="hidden bg-emerald-700 hover:bg-emerald-800 sm:inline-flex">
          <a href="#daftar" data-track="cta-navbar-register">Daftar Sekarang</a>
        </Button> -->
        <button
          class="rounded-md p-2 text-slate-700 hover:bg-slate-100 md:hidden"
          :aria-expanded="open"
          aria-controls="mobile-menu"
          aria-label="Buka menu"
          @click="open = !open"
        >
          <component :is="open ? X : Menu" class="h-6 w-6" />
        </button>
      </div>
    </nav>

    <div v-if="open" id="mobile-menu" class="border-t border-slate-100 bg-white px-4 pb-4 md:hidden">
      <ul class="flex flex-col">
        <li v-for="link in navLinks" :key="link.target">
          <a
            :href="`#${link.target}`"
            class="block py-3 text-base font-medium text-slate-700"
            @click="close"
          >
            {{ link.label }}
          </a>
        </li>
      </ul>
      <Button as-child class="mt-2 w-full bg-emerald-700 hover:bg-emerald-800">
        <a href="#daftar" data-track="cta-navbar-register" @click="close">Daftar Sekarang</a>
      </Button>
    </div>
  </header>
</template>