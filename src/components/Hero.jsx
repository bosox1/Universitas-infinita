import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import InfinityScene from './InfinityScene.jsx'
import crest from '../assets/crest.webp'

const links = [
  ['Місія', '#mission'],
  ['Становлення', '#stats'],
  ['Стратегія', '#strategy'],
  ['Віхи', '#history'],
  ['Вступ', '#admission'],
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-cream/85 backdrop-blur-md shadow-[0_1px_0_rgba(201,162,39,.35)] py-2' : 'py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
        <a href="#top" className="flex items-center gap-3">
          <img src={crest} alt="" className="h-12 w-12 object-contain drop-shadow-sm" />
          <span className="font-display text-sm tracking-[0.2em] text-burgundy">
            Universitas <span className="text-gold-dark">Infinita</span>
          </span>
        </a>
        <nav className="hidden gap-8 md:flex">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="group relative font-display text-[0.8rem] tracking-[0.18em] text-ink/80 transition-colors hover:text-burgundy"
            >
              {label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-500 group-hover:w-full" />
            </a>
          ))}
        </nav>
        <a
          href="#admission"
          className="hidden rounded-full border border-burgundy/40 px-5 py-2 font-display text-xs tracking-[0.2em] text-burgundy transition hover:bg-burgundy hover:text-gold-light sm:block"
        >
          Вступити
        </a>
      </div>
    </header>
  )
}

const word = (text, delay) =>
  text.split('').map((ch, i) => (
    <motion.span
      key={i}
      className="inline-block"
      initial={{ opacity: 0, y: 40, rotateX: -80 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 1, delay: delay + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
    >
      {ch}
    </motion.span>
  ))

export default function Hero() {
  return (
    <section id="top" className="relative h-[100svh] min-h-[680px] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,#fffaf0_0%,#f6efe0_45%,#ecdfc4_100%)]" />
      <InfinityScene />

      <div className="pointer-events-none relative z-10 flex h-full flex-col items-center justify-end px-6 pb-20 text-center md:pb-24">
        <motion.p
          className="mb-5 font-display text-[0.7rem] tracking-[0.45em] text-gold-dark"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.2 }}
        >
          FUNDATA AB AETERNITATE · ЗАСНОВАНИЙ ВІД ПОЧАТКУ СТАНОВЛЕННЯ
        </motion.p>

        <h1 className="font-display text-5xl leading-[0.95] tracking-[0.06em] sm:text-7xl lg:text-8xl" style={{ perspective: 800 }}>
          <span className="block text-burgundy">{word('UNIVERSITAS', 0.3)}</span>
          <motion.span
            className="gold-text block"
            initial={{ opacity: 0, clipPath: 'inset(0 100% 0 0)', letterSpacing: '0.35em' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0% 0 0)', letterSpacing: '0.06em' }}
            transition={{ duration: 1.6, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            INFINITA
          </motion.span>
        </h1>

        <motion.div
          className="mt-7"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1.7 }}
        >
          <p className="font-serif text-2xl italic text-burgundy/90 sm:text-3xl">Semper ultra, nusquam</p>
          <p className="mt-1 font-serif text-lg tracking-wide text-ink/60">Завжди далі. Нікуди.</p>
        </motion.div>

        <motion.div
          className="pointer-events-auto mt-10 flex flex-col gap-4 sm:flex-row"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.1 }}
        >
          <a
            href="#mission"
            className="group relative overflow-hidden rounded-full bg-burgundy px-9 py-4 font-display text-xs tracking-[0.25em] text-gold-light shadow-[0_10px_30px_-10px_rgba(122,15,29,.7)] transition hover:shadow-[0_14px_40px_-10px_rgba(122,15,29,.9)]"
          >
            <span className="relative z-10">Розпочати становлення</span>
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-gold/40 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
          </a>
          <a
            href="#strategy"
            className="rounded-full border border-gold-dark/50 px-9 py-4 font-display text-xs tracking-[0.25em] text-gold-dark transition hover:border-burgundy hover:text-burgundy"
          >
            Стратегія розвитку
          </a>
        </motion.div>
      </div>

      <motion.a
        href="#mission"
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-gold-dark"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.4, repeat: Infinity }}
        aria-label="Гортати далі"
      >
        <svg width="22" height="34" viewBox="0 0 22 34" fill="none" stroke="currentColor" strokeWidth="1.2">
          <rect x="1" y="1" width="20" height="32" rx="10" />
          <line x1="11" y1="8" x2="11" y2="14" />
        </svg>
      </motion.a>
    </section>
  )
}
