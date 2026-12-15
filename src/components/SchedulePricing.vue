<script setup>
import { CalendarDays, Clock, MapPin, CheckCircle2 } from 'lucide-vue-next'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { schedule } from '@/data/data'

const info = [
  { icon: CalendarDays, label: 'Periode kelas', value: schedule.period },
  { icon: Clock, label: 'Waktu belajar', value: schedule.time },
  { icon: MapPin, label: 'Lokasi', value: schedule.location },
]
</script>

<template>
  <section id="jadwal" class="scroll-mt-20 bg-emerald-50 py-14 md:py-20">
    <div class="mx-auto max-w-6xl px-4">
      <h2 v-reveal class="text-center text-2xl font-bold text-emerald-950 sm:text-3xl">{{ schedule.title }}</h2>

      <div class="mt-10 grid gap-6 lg:grid-cols-2">
        <Card v-reveal>
          <CardHeader><CardTitle class="text-lg">Jadwal & lokasi</CardTitle></CardHeader>
          <CardContent>
            <dl class="space-y-4">
              <div v-for="row in info" :key="row.label" class="flex gap-3">
                <component :is="row.icon" class="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
                <div>
                  <dt class="text-sm text-slate-500">{{ row.label }}</dt>
                  <dd class="font-medium text-slate-900">{{ row.value ?? 'Segera diumumkan' }}</dd>
                </div>
              </div>
            </dl>

            <h3 class="mt-6 font-semibold text-slate-900">{{ schedule.includesTitle }}</h3>
            <ul class="mt-3 grid gap-2 text-sm text-slate-700 sm:grid-cols-2">
              <li v-for="item in schedule.includes" :key="item" class="flex gap-2">
                <CheckCircle2 class="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                {{ item }}
              </li>
            </ul>
          </CardContent>
        </Card>

        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          <div v-for="(pkg, i) in schedule.packages" :key="pkg.id" v-reveal="(i + 1) * 100">
          <Card
            :class="[
              'h-full transition duration-300 motion-safe:hover:-translate-y-1 hover:shadow-lg',
              pkg.highlight ? 'border-2 border-amber-400 bg-amber-50' : '',
            ]"
          >
            <CardContent class="pt-6">
              <Badge v-if="pkg.highlight" class="mb-2 bg-amber-300 text-amber-950 hover:bg-amber-300">Paling hemat</Badge>
              <p class="font-semibold text-slate-900">{{ pkg.name }}</p>
              <p class="mt-1 text-3xl font-extrabold text-emerald-800">{{ pkg.price ?? 'Segera diumumkan' }}</p>
              <p v-if="pkg.note" class="mt-1 text-sm text-slate-600">{{ pkg.note }}</p>
            </CardContent>
          </Card>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>