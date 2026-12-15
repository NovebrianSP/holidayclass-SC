<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'
import { gallery } from '@/data/data'
import { iconMap } from '@/lib/icons'

const track = ref(null)
const canPrev = ref(false)
const canNext = ref(true)
const active = ref(0)

const fallback = {
  emerald: 'bg-emerald-700 text-white',
  amber: 'bg-amber-300 text-amber-950',
  teal: 'bg-teal-600 text-white',
}

const behavior = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'

// Jarak satu geseran = lebar satu slide + jarak antar slide (gap)
function step() {
  const el = track.value
  const first = el?.children[0]
  if (!first) return 0
  const gap = parseFloat(getComputedStyle(el).columnGap) || 0
  return first.getBoundingClientRect().width + gap
}

function update() {
  const el = track.value
  if (!el) return
  canPrev.value = el.scrollLeft > 4
  canNext.value = el.scrollLeft + el.clientWidth < el.scrollWidth - 4
  const s = step()
  const last = gallery.items.length - 1
  active.value = !canNext.value ? last : s ? Math.min(last, Math.round(el.scrollLeft / s)) : 0
}

const scrollByStep = (dir) => track.value.scrollBy({ left: dir * step(), behavior: behavior() })
const goTo = (i) => track.value.scrollTo({ left: i * step(), behavior: behavior() })

function onKeydown(e) {
  if (e.key === 'ArrowRight') { e.preventDefault(); scrollByStep(1) }
  if (e.key === 'ArrowLeft') { e.preventDefault(); scrollByStep(-1) }
}

onMounted(() => {
  update()
  window.addEventListener('resize', update)
})
onBeforeUnmount(() => window.removeEventListener('resize', update))
</script>

<template>
  <section id="galeri" class="scroll-mt-20 bg-emerald-900 py-14 text-white md:py-20">
    <div class="mx-auto max-w-6xl px-4">
      <div class="flex items-end justify-between gap-4">
        <h2 v-reveal class="text-2xl font-bold sm:text-3xl">{{ gallery.title }}</h2>
        <div class="hidden gap-2 sm:flex">
          <button
            type="button"
            class="rounded-full bg-white/10 p-2 transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-30"
            aria-label="Foto sebelumnya"
            :disabled="!canPrev"
            @click="scrollByStep(-1)"
          >
            <ChevronLeft class="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            class="rounded-full bg-white/10 p-2 transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-30"
            aria-label="Foto berikutnya"
            :disabled="!canNext"
            @click="scrollByStep(1)"
          >
            <ChevronRight class="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div v-reveal="100" role="region" aria-roledescription="carousel" aria-label="Galeri kegiatan Holiday Class">
        <ul
          ref="track"
          tabindex="0"
          class="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto rounded-2xl pb-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          @scroll.passive="update"
          @keydown="onKeydown"
        >
          <li
            v-for="(item, i) in gallery.items"
            :key="item.id"
            role="group"
            aria-roledescription="slide"
            :aria-label="`${i + 1} dari ${gallery.items.length}`"
            class="relative aspect-[4/3] w-[85%] shrink-0 snap-start overflow-hidden rounded-3xl bg-emerald-800 sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.7rem)]"
          >
            <img
              v-if="item.photo"
              :src="item.photo"
              alt=""
              width="640"
              height="480"
              loading="lazy"
              class="absolute inset-0 h-full w-full object-cover"
            />
            <div v-else :class="['absolute inset-0 flex items-start p-5', fallback[item.accent]]">
              <component :is="iconMap[item.icon]" class="h-10 w-10" aria-hidden="true" />
            </div>
            <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 pt-12">
              <p class="font-semibold leading-snug">{{ item.caption }}</p>
            </div>
          </li>
        </ul>

        <div class="mt-5 flex justify-center gap-2" role="group" aria-label="Pilih foto">
          <button
            v-for="(item, i) in gallery.items"
            :key="item.id"
            type="button"
            :aria-label="`Ke foto ${i + 1}`"
            :aria-current="active === i ? 'true' : undefined"
            :class="['h-2 rounded-full transition-all', active === i ? 'w-6 bg-amber-300' : 'w-2 bg-white/40']"
            @click="goTo(i)"
          />
        </div>
      </div>
    </div>
  </section>
</template>