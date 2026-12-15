<script setup>
import { features } from '@/data/data'
import { iconMap } from '@/lib/icons'
</script>

<template>
  <section id="keunggulan" class="scroll-mt-20 bg-white py-14 md:py-20">
    <div class="mx-auto max-w-6xl px-4">
      <h2 v-reveal class="mx-auto max-w-2xl text-center text-2xl font-bold text-emerald-950 sm:text-3xl">
        {{ features.title }}
      </h2>
      <div class="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        <div v-for="(item, i) in features.items" :key="item.title" v-reveal="i * 100">
          <div class="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-700 text-white">
            <component :is="iconMap[item.icon]" class="h-5 w-5" aria-hidden="true" />
          </div>
          <h3 class="mt-4 text-lg font-semibold text-emerald-950">{{ item.title }}</h3>
          <p class="mt-1 text-sm leading-relaxed text-slate-600">{{ item.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>