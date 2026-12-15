<script setup>
import { problem } from '@/data/data'
</script>

<template>
  <section class="bg-white py-14 md:py-20">
    <div class="mx-auto max-w-3xl px-4 text-center">
      <h2 v-reveal class="text-2xl font-bold text-emerald-950 sm:text-3xl">{{ problem.title }}</h2>
      <p v-reveal="100" class="mt-4 text-base leading-relaxed text-slate-700 sm:text-lg">{{ problem.description }}</p>
    </div>
  </section>
</template>