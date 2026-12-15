<script setup>
import { onMounted, ref } from 'vue'

defineProps({
  src: { type: String, required: true },
  alt: { type: String, default: '' },
  width: Number,
  height: Number,
  eager: { type: Boolean, default: false },
})

const imgEl = ref(null)
const loaded = ref(false)
const failed = ref(false)

// Kalau foto sudah ada di cache, event "load" bisa terjadi sebelum listener terpasang.
onMounted(() => {
  if (imgEl.value?.complete && imgEl.value.naturalWidth > 0) loaded.value = true
})
</script>

<template>
  <div class="absolute inset-0 overflow-hidden">
    <!-- Cadangan bila foto gagal dimuat -->
    <div v-if="failed" class="absolute inset-0 bg-emerald-800" />

    <template v-else>
      <!-- Skeleton -->
      <div
        v-if="!loaded"
        class="absolute inset-0 animate-pulse bg-slate-300 motion-reduce:animate-none"
        aria-hidden="true"
      />
      <img
        ref="imgEl"
        :src="src"
        :alt="alt"
        :width="width"
        :height="height"
        :loading="eager ? 'eager' : 'lazy'"
        :fetchpriority="eager ? 'high' : undefined"
        :class="[
          'h-full w-full object-cover transition-opacity duration-500 motion-reduce:transition-none',
          loaded ? 'opacity-100' : 'opacity-0',
        ]"
        @load="loaded = true"
        @error="failed = true"
      />
    </template>
  </div>
</template>