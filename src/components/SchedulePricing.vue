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

      <div class="mt-10 grid items-start gap-6 lg:grid-cols-2">
        <!-- Kartu kiri menempel saat digulir, jadi tidak ada ruang kosong di bawahnya -->
        <Card v-reveal class="gap-5 lg:sticky lg:top-24">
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

        <div>
          <h3 v-reveal class="mb-3 text-lg font-semibold text-emerald-950">Pilihan paket & biaya</h3>
          <ul class="space-y-2.5">
            <template v-for="(pkg, i) in schedule.packages" :key="pkg.id">
              <!-- Penanda grup: paket pertama = reguler, sisanya bundling -->
              <li v-if="i === 1" v-reveal class="pt-2 text-sm font-semibold text-emerald-900">
                Paket bundling (ikut lebih dari satu kelas)
              </li>
              <li v-reveal="i * 80">
                <Card
                  :class="[
                    'gap-0 py-0 transition duration-300 motion-safe:hover:-translate-y-0.5 hover:shadow-md',
                    pkg.highlight ? 'border-2 border-amber-400 bg-amber-50' : '',
                  ]"
                >
                  <CardContent class="flex items-center justify-between gap-4 px-5 py-3.5">
                    <div class="min-w-0">
                      <Badge v-if="pkg.highlight" class="mb-1 bg-amber-300 text-amber-950 hover:bg-amber-300">
                        Paling lengkap
                      </Badge>
                      <p class="font-semibold leading-snug text-slate-900">{{ pkg.name }}</p>
                      <p class="text-sm text-slate-600">{{ pkg.detail }}</p>
                      <p v-if="pkg.note" class="mt-0.5 text-sm text-slate-600">{{ pkg.note }}</p>
                    </div>
                    <p class="shrink-0 text-right text-lg font-extrabold tabular-nums text-emerald-800 sm:text-xl">
                      {{ pkg.price ?? 'Segera diumumkan' }}
                    </p>
                  </CardContent>
                </Card>
              </li>
            </template>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>