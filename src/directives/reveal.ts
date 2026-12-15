import './reveal.css'

// Pemakaian: v-reveal  atau  v-reveal="150"  (angka = jeda dalam milidetik, untuk stagger)

const canAnimate =
  typeof window !== 'undefined' &&
  'IntersectionObserver' in window &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches

const delays = new WeakMap()
const timers = new WeakMap()
let observer

function finish(el) {
  // Setelah animasi selesai, lepas kelas supaya efek hover pada elemen tidak bentrok.
  el.classList.remove('reveal', 'is-visible')
  el.style.removeProperty('--reveal-delay')
}

function onIntersect(entries) {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue
    const el = entry.target
    observer.unobserve(el)
    el.classList.add('is-visible')
    timers.set(el, setTimeout(() => finish(el), (delays.get(el) ?? 0) + 800))
  }
}

export const reveal = {
  mounted(el, binding) {
    if (!canAnimate) return
    const delay = Number(binding.value) || 0
    delays.set(el, delay)
    el.style.setProperty('--reveal-delay', `${delay}ms`)
    el.classList.add('reveal')
    observer ??= new IntersectionObserver(onIntersect, {
      threshold: 0.15,
      rootMargin: '0px 0px -8% 0px',
    })
    observer.observe(el)
  },
  unmounted(el) {
    observer?.unobserve(el)
    clearTimeout(timers.get(el))
  },
}