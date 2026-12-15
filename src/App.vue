<script setup>
import Navbar from '@/components/Navbar.vue'
import HeroSection from '@/components/HeroSection.vue'
import ProblemSection from '@/components/ProblemSection.vue'
import ClassList from '@/components/ClassList.vue'
import FeaturesSection from '@/components/FeatureSection.vue'
import GalleryCarousel from '@/components/GalleryCarousel.vue'
import SchedulePricing from '@/components/SchedulePricing.vue'
import RegistrationForm from '@/components/RegistrationForm.vue'
import FaqSection from '@/components/FaqSection.vue'
import FooterSection from '@/components/FooterSection.vue'
import FloatingWhatsApp from '@/components/FloatingWhatsapp.vue'
</script>

<template>
  <Navbar />
  <main>
    <HeroSection />
    <ProblemSection />
    <ClassList />
    <FeaturesSection />
    <GalleryCarousel />
    <SchedulePricing />
    <RegistrationForm />
    <FaqSection />
  </main>
  <FooterSection />
  <FloatingWhatsApp />
</template>