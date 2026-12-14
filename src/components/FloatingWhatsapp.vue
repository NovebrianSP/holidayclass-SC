<script setup>
import { MessageCircle } from 'lucide-vue-next'
import { buildWhatsAppLink } from '@/lib/whatsapp'
</script>

<template>
  <a
    :href="buildWhatsAppLink()"
    target="_blank"
    rel="noopener"
    aria-label="Tanya admin lewat WhatsApp"
    data-track="fab-whatsapp"
    class="fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-3 text-white shadow-lg hover:bg-emerald-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-900"
  >
    <MessageCircle class="h-6 w-6" aria-hidden="true" />
    <span class="hidden text-sm font-semibold sm:inline">Tanya Admin</span>
  </a>
</template>