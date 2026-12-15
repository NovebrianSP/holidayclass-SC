<script setup>
import { CheckCircle2 } from 'lucide-vue-next'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { classes } from '@/data/data'
import { iconMap } from '@/lib/icons'

// Nama aksen di data dipetakan ke class lengkap (Tailwind tidak mengenali class dinamis).
const accents = {
  emerald: { icon: 'bg-emerald-100 text-emerald-800', check: 'text-emerald-700', badge: 'bg-emerald-100 text-emerald-900' },
  amber: { icon: 'bg-amber-100 text-amber-900', check: 'text-amber-600', badge: 'bg-amber-100 text-amber-900' },
  teal: { icon: 'bg-teal-100 text-teal-800', check: 'text-teal-600', badge: 'bg-teal-100 text-teal-900' },
}
</script>

<template>
  <section id="program" class="scroll-mt-20 bg-emerald-50 py-14 md:py-20">
    <div class="mx-auto max-w-6xl px-4">
      <h2 v-reveal class="text-center text-2xl font-bold text-emerald-950 sm:text-3xl">Pilihan Program Kelas</h2>

      <div class="mt-10 grid gap-6 md:grid-cols-3">
        <div v-for="(c, i) in classes" :key="c.id" v-reveal="i * 100" class="flex">
          <Card class="flex w-full flex-col transition duration-300 motion-safe:hover:-translate-y-1 hover:shadow-lg">
          <CardHeader>
            <div :class="['flex h-12 w-12 items-center justify-center rounded-2xl', accents[c.accent].icon]">
              <component :is="iconMap[c.icon]" class="h-6 w-6" aria-hidden="true" />
            </div>
            <Badge variant="secondary" :class="['mt-3 w-fit', accents[c.accent].badge]">{{ c.badge }}</Badge>
            <CardTitle class="mt-2 text-xl">{{ c.title }}</CardTitle>
            <CardDescription class="font-medium text-slate-700">{{ c.tagline }}</CardDescription>
          </CardHeader>
          <CardContent class="flex flex-1 flex-col">
            <p class="text-sm leading-relaxed text-slate-600">{{ c.description }}</p>
            <ul class="mt-4 space-y-2 text-sm text-slate-700">
              <li v-for="p in c.points" :key="p" class="flex gap-2">
                <CheckCircle2 :class="['mt-0.5 h-4 w-4 shrink-0', accents[c.accent].check]" aria-hidden="true" />
                <span>{{ p }}</span>
              </li>
            </ul>
            <Button as-child variant="outline" class="mt-6 w-full">
              <a href="#daftar" :data-track="`cta-class-${c.id}`">Daftar kelas ini</a>
            </Button>
          </CardContent>
        </Card>
        </div>
      </div>
    </div>
  </section>
</template>