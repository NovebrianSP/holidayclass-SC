<script setup>
import { computed, ref } from 'vue'
import { ExternalLink } from 'lucide-vue-next'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { contact, registration } from '@/data/data'
import { buildWhatsAppLink } from '@/lib/whatsapp'

const loaded = ref(false)

const subtitle = computed(() =>
  registration.subtitle.replace('{quota}', registration.quota ?? 'jumlah terbatas'),
)
</script>

<template>
  <section id="daftar" class="scroll-mt-20 bg-white py-14 md:py-20">
    <div class="mx-auto max-w-3xl px-4">
      <div v-reveal class="text-center">
        <h2 class="text-2xl font-bold text-emerald-950 sm:text-3xl">{{ registration.title }}</h2>
        <p class="mt-3 text-slate-700">{{ subtitle }}</p>
        <p class="mt-2 text-slate-600">{{ registration.instruction }}</p>
      </div>

      <div v-if="contact.formUrl" class="mt-6 flex justify-center">
        <Button as-child variant="outline" class="border-emerald-700 text-emerald-800">
          <a :href="contact.formUrl" target="_blank" rel="noopener" data-track="cta-form-new-tab">
            {{ registration.newTabLabel }}
            <ExternalLink class="ml-2 h-4 w-4" aria-hidden="true" />
          </a>
        </Button>
      </div>

      <!-- <Card v-reveal="100" class="mt-6 overflow-hidden">
        <CardContent class="relative p-0">
          <template v-if="contact.formEmbedUrl">
            <div v-if="!loaded" class="absolute inset-0 animate-pulse space-y-4 bg-slate-50 p-6" aria-hidden="true">
              <div class="h-6 w-2/3 rounded bg-slate-200" />
              <div class="h-4 w-full rounded bg-slate-200" />
              <div class="h-10 w-full rounded bg-slate-200" />
              <div class="h-10 w-full rounded bg-slate-200" />
              <div class="h-10 w-1/2 rounded bg-slate-200" />
            </div>
            <iframe
              :src="contact.formEmbedUrl"
              title="Formulir pendaftaran Holiday Class"
              class="h-[720px] w-full border-0"
              loading="lazy"
              @load="loaded = true"
            >
              Memuat…
            </iframe>
          </template>

          <div v-else class="p-8 text-center text-slate-600">
            <p>Formulir pendaftaran akan segera tersedia.</p>
            <Button as-child class="mt-4 bg-emerald-700 hover:bg-emerald-800">
              <a :href="buildWhatsAppLink()" target="_blank" rel="noopener" data-track="cta-form-whatsapp">
                Daftar lewat WhatsApp
              </a>
            </Button>
          </div>
        </CardContent>
      </Card> -->
    </div>
  </section>
</template>