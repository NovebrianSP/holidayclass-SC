<script setup>
import { CheckCircle2 } from 'lucide-vue-next'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { hero, classes, contact } from '@/data/data'
import { iconMap } from '@/lib/icons'
import { buildWhatsAppLink } from '@/lib/whatsapp'

const tileStyles = {
  emerald: 'bg-emerald-700 text-white',
  amber: 'bg-amber-300 text-amber-950',
  teal: 'bg-teal-600 text-white',
}
// Link tombol utama: Google Form bila ada, jika tidak ke section #daftar.
const registerHref = contact.formUrl ?? '#daftar'
</script>

<template>
  <section id="beranda" class="scroll-mt-20 bg-emerald-50 py-12 md:py-20">
    <div class="mx-auto grid max-w-6xl items-center gap-10 px-4 lg:grid-cols-[1.15fr_1fr]">
      <div>
        <Badge class="bg-amber-200 text-amber-950 hover:bg-amber-200">{{ hero.badge }}</Badge>
        <h1 class="mt-4 text-3xl font-extrabold leading-tight text-emerald-950 sm:text-4xl lg:text-5xl">
          {{ hero.headline }}
        </h1>
        <p class="mt-4 max-w-xl text-base leading-relaxed text-slate-700 sm:text-lg">
          {{ hero.subheadline.before }}<strong class="font-semibold text-emerald-900">{{ hero.subheadline.highlight
            }}</strong>{{ hero.subheadline.after }}
        </p>

        <div class="mt-6 flex flex-col gap-3 sm:flex-row">
          <Button as-child size="lg" class="bg-emerald-700 hover:bg-emerald-800">
            <a :href="registerHref" data-track="cta-hero-register">{{ hero.primaryCta }}</a>
          </Button>
          <Button as-child size="lg" variant="outline" class="border-emerald-700 text-emerald-800">
            <a :href="buildWhatsAppLink()" target="_blank" rel="noopener" data-track="cta-hero-whatsapp">
              {{ hero.secondaryCta }}
            </a>
          </Button>
        </div>

        <ul class="mt-6 flex flex-col gap-2 text-sm text-slate-700 sm:flex-row sm:flex-wrap sm:gap-x-5">
          <li v-for="item in hero.microcopy" :key="item" class="flex items-center gap-1.5">
            <CheckCircle2 class="h-4 w-4 text-emerald-700" aria-hidden="true" />
            {{ item }}
          </li>
        </ul>
      </div>

      <!-- Kolase sementara dari data kelas. Ganti dengan foto .webp bila sudah ada. -->
      <div class="grid grid-cols-2 gap-3" aria-hidden="true">
        <div v-for="(c, i) in classes" :key="c.id" :class="[
          'relative isolate flex flex-col justify-between overflow-hidden rounded-3xl p-5 shadow-sm',
          c.photo ? 'bg-slate-200 text-white' : tileStyles[c.accent],
          i === 0 ? 'col-span-2 aspect-[16/7]' : 'aspect-square',
        ]">
          <!-- Foto + lapisan gelap agar teks terbaca -->
          <template v-if="c.photo">
            <img :src="c.photo" alt="" :width="i === 0 ? 900 : 560" :height="i === 0 ? 394 : 560"
              :loading="i === 0 ? 'eager' : 'lazy'" :fetchpriority="i === 0 ? 'high' : undefined"
              class="absolute inset-0 -z-10 h-full w-full object-cover" />
            <div class="absolute inset-0 -z-10 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          </template>

          <component :is="iconMap[c.icon]" class="h-9 w-9" />
          <p class="text-lg font-bold leading-snug">{{ c.title }}</p>
        </div>
      </div>
    </div>
  </section>
</template>