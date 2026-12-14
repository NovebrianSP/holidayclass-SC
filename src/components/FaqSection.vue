<script setup>
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { faqs } from '@/data/data'
</script>

<template>
  <section id="faq" class="scroll-mt-20 bg-emerald-50 py-14 md:py-20">
    <div class="mx-auto max-w-3xl px-4">
      <h2 class="text-center text-2xl font-bold text-emerald-950 sm:text-3xl">Pertanyaan yang Sering Diajukan</h2>
      <Accordion type="single" collapsible class="mt-8 rounded-xl bg-white px-5">
        <AccordionItem v-for="(f, i) in faqs" :key="f.question" :value="`faq-${i}`">
          <AccordionTrigger class="text-left font-semibold text-slate-900">{{ f.question }}</AccordionTrigger>
          <AccordionContent class="text-slate-700">{{ f.answer }}</AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  </section>
</template>