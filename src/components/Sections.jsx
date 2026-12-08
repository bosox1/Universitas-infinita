import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Reveal, Eyebrow, Ornament } from './ui.jsx'
import crestGrand from '../assets/crest-grand.webp'
import crest from '../assets/crest.webp'

/* ───────────── Декларація ───────────── */

const declaration = [
  'Університет усвідомлює себе як інституційне втілення безперервного становлення, у якому кожне досягнення є передумовою наступного досягнення, а кожна реалізована перспектива відкриває перспективу подальшої реалізації перспектив.',
  'Наша місія полягає у невпинному розгортанні потенціалу розвитку через поглиблення передумов його подальшого розгортання. Ми не обмежуємо себе кінцевістю результату, адже будь-який результат є лише тимчасовою межею нескінченного поступу.',
  'Кожна подолана суперечність породжує нову суперечність, кожне організаційне рішення — необхідність наступного рішення. У цьому ми вбачаємо фундаментальний принцип інституційної життєздатності.',
  'Ми утверджуємо пріоритет становлення над буттям, процесу над результатом, можливості над дійсністю. Наше заперечення не потребує діалектичного зняття (Aufhebung), оскільки саме збереження суперечності забезпечує безперервність нашого руху.',
  'Стратегічною метою університету є формування умов для досягнення стратегічних цілей шляхом систематичного оновлення стратегій їх досягнення.',
  'Ми не просто відповідаємо на виклики сучасності — ми створюємо інституційні передумови для формування нових відповідей на виклики, породжені попередніми відповідями.',
  'Університет не має остаточної точки призначення, адже її досягнення поставило б під загрозу саму необхідність поступу. Наша нескінченність є гарантією того, що жодне завершення не перерве величі нашого становлення.',
]

export function Declaration() {
  return (
    <section id="mission" className="paper relative py-28 md:py-36">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-[1fr_1.1fr] lg:gap-24">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <img src={crestGrand} alt="Герб Universitas Infinita" className="float-slow mx-auto w-full max-w-md" />
          </Reveal>
          <Reveal delay={0.2} className="mt-6 text-center">
            <p className="font-display text-xs tracking-[0.3em] text-gold-dark">Великий герб університету</p>
          </Reveal>
        </div>

        <div>
          <Reveal>
            <Eyebrow>Програмна декларація університету</Eyebrow>
            <h2 className="mt-5 font-display text-4xl leading-tight text-burgundy md:text-5xl">
              Ми є рухом, що обґрунтовує себе <span className="gold-text">рухом</span>
            </h2>
            <Ornament className="my-10 max-w-xs" />
          </Reveal>

          <div className="space-y-7 text-xl leading-relaxed text-ink/85 md:text-[1.35rem]">
            {declaration.map((p, i) => (
              <Reveal key={i} delay={0.05}>
                <p className={i === 0 ? 'drop-cap' : ''}>{p}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-14 border-l-2 border-gold pl-8">
            <p className="font-serif text-2xl italic leading-snug text-burgundy md:text-3xl">
              Ми є рухом, що обґрунтовує себе рухом. Ми є розвитком, що підтверджує себе необхідністю подальшого розвитку. Ми є
              майбутнім, яке повсякчас залишається майбутнім.
            </p>
            <p className="mt-6 font-display text-sm tracking-[0.3em] text-gold-dark">SEMPER ULTRA, NUSQUAM</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ───────────── Стрічка цитат ───────────── */

const quotes = [
  'Завжди далі. Нікуди.',
  'Кожне досягнення є передумовою наступного досягнення',
  'Становлення понад буттям',
  'Процес понад результатом',
  'Можливість понад дійсністю',
  'Ми є майбутнім, яке повсякчас залишається майбутнім',
]

export function Marquee() {
  const row = [...quotes, ...quotes]
  return (
    <div className="relative overflow-hidden border-y border-gold/40 bg-burgundy py-5">
      <div className="marquee flex w-max gap-12 whitespace-nowrap">
        {[...row, ...row].map((q, i) => (
          <span key={i} className="flex items-center gap-12 font-serif text-xl italic text-gold-light/90">
            {q}
            <span className="text-gold not-italic">∞</span>
          </span>
        ))}
      </div>
    </div>
  )
}

/* ───────────── Лічильники ───────────── */

function useTicker(start, every, step = 1) {
  const [v, setV] = useState(start)
  useEffect(() => {
    const id = setInterval(() => setV((x) => x + step), every)
    return () => clearInterval(id)
  }, [every, step])
  return v
}

const fmt = (n) => n.toLocaleString('uk-UA')

export function Stats() {
  const strategies = useTicker(1847, 1400)
  const meetings = useTicker(12940, 260)
  const concepts = useTicker(312, 3200)

  const items = [
    { value: fmt(strategies), label: 'стратегій розвитку ухвалено', note: 'і ще одна вже на погодженні' },
    { value: '0', label: 'остаточно досягнутих цілей', note: 'це принципова позиція' },
    { value: fmt(meetings), label: 'засідань щодо підготовки засідань', note: 'у режимі реального часу' },
    { value: fmt(concepts), label: 'концепцій розроблення концепцій', note: 'перебувають у становленні' },
  ]

  return (
    <section id="stats" className="relative overflow-hidden bg-burgundy-dark py-28 text-cream">
      <div className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:radial-gradient(circle_at_center,#ecd48a_1px,transparent_1px)] [background-size:28px_28px]" />
      <div className="relative mx-auto max-w-7xl px-6">
        <Reveal className="text-center">
          <Eyebrow light>Університет у цифрах</Eyebrow>
          <h2 className="mt-5 font-display text-4xl text-gold-light md:text-5xl">Безперервне становлення</h2>
          <p className="mx-auto mt-5 max-w-2xl text-xl text-cream/70">
            Показники оновлюються щосекунди, адже жоден показник не є остаточним.
          </p>
        </Reveal>

        <div className="mt-20 grid gap-px overflow-hidden rounded-2xl bg-gold/25 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it, i) => (
            <Reveal key={i} delay={i * 0.12} className="bg-burgundy-dark p-10 text-center">
              <div className="gold-text font-display text-5xl tabular-nums md:text-6xl">{it.value}</div>
              <div className="mt-4 font-display text-xs tracking-[0.2em] text-gold-light/90 uppercase">{it.label}</div>
              <div className="mt-2 font-serif text-lg italic text-cream/50">{it.note}</div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16 text-center">
          <motion.div
            className="gold-text inline-block font-display text-8xl leading-none"
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            ∞
          </motion.div>
          <p className="mt-3 font-display text-xs tracking-[0.25em] text-gold-light/80 uppercase">
            перспектив подальшої реалізації перспектив
          </p>
        </Reveal>
      </div>
    </section>
  )
}

/* ───────────── Стратегічний цикл ───────────── */

const cycle = ['Стратегія', 'Умови для досягнення', 'Оновлення стратегії', 'Передумови нової стратегії']

export function Strategy() {
  const R = 44 // % від радіуса
  return (
    <section id="strategy" className="paper py-28 md:py-36">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
        <div>
          <Reveal>
            <Eyebrow>Стратегія розвитку</Eyebrow>
            <h2 className="mt-5 font-display text-4xl leading-tight text-burgundy md:text-5xl">
              Стратегічний <span className="gold-text">цикл</span>
            </h2>
            <Ornament className="my-10 max-w-xs" />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-2xl leading-relaxed text-ink/85">
              Стратегічною метою університету є формування умов для досягнення стратегічних цілей шляхом систематичного оновлення
              стратегій їх досягнення.
            </p>
          </Reveal>
          <div className="mt-10 space-y-5">
            {cycle.map((c, i) => (
              <Reveal key={c} delay={0.15 + i * 0.1}>
                <div className="flex items-baseline gap-5 border-b border-gold/30 pb-4">
                  <span className="font-display text-sm text-gold-dark">{['I', 'II', 'III', 'IV'][i]}</span>
                  <span className="font-display text-lg tracking-wide text-burgundy">{c}</span>
                  <span className="ml-auto font-serif italic text-ink/50">→ {cycle[(i + 1) % cycle.length]}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="relative mx-auto aspect-square w-full max-w-[520px]">
          {/* Нерухоме кільце зі стрілками */}
          <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full text-gold">
            <defs>
              <marker id="arr" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                <path d="M0,0 L10,5 L0,10 z" fill="currentColor" />
              </marker>
            </defs>
            <circle cx="100" cy="100" r="88" fill="none" stroke="currentColor" strokeOpacity=".25" strokeWidth=".6" strokeDasharray="1 3" />
            <circle cx="100" cy="100" r="62" fill="none" stroke="#7a0f1d" strokeOpacity=".12" strokeWidth=".6" />
          </svg>

          {/* Обертовий шар */}
          <motion.div
            className="absolute inset-0"
            animate={{ rotate: 360 }}
            transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
          >
            <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full text-gold">
              {[0, 1, 2, 3].map((i) => {
                const a0 = (i * 90 + 14) * (Math.PI / 180)
                const a1 = (i * 90 + 76) * (Math.PI / 180)
                const r = 88
                return (
                  <path
                    key={i}
                    d={`M ${100 + r * Math.cos(a0)} ${100 + r * Math.sin(a0)} A ${r} ${r} 0 0 1 ${100 + r * Math.cos(a1)} ${100 + r * Math.sin(a1)}`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    markerEnd="url(#arr)"
                  />
                )
              })}
            </svg>
            {cycle.map((c, i) => {
              const a = (i * 90 - 90) * (Math.PI / 180)
              return (
                <div
                  key={c}
                  className="absolute"
                  style={{ left: `${50 + R * Math.cos(a)}%`, top: `${50 + R * Math.sin(a)}%`, transform: 'translate(-50%,-50%)' }}
                >
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
                    className="w-32 rounded-xl border border-gold/50 bg-cream/95 px-3 py-3 text-center shadow-[0_8px_30px_-12px_rgba(122,15,29,.4)] sm:w-40"
                  >
                    <div className="font-display text-[0.65rem] tracking-[0.2em] text-gold-dark">{['I', 'II', 'III', 'IV'][i]}</div>
                    <div className="mt-1 font-display text-xs leading-snug text-burgundy sm:text-sm">{c}</div>
                  </motion.div>
                </div>
              )
            })}
          </motion.div>

          {/* Центр */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex aspect-square w-[38%] flex-col items-center justify-center rounded-full bg-burgundy text-center shadow-[0_20px_60px_-20px_rgba(122,15,29,.8)] ring-1 ring-gold/60">
              <span className="gold-text font-display text-5xl leading-none sm:text-6xl">∞</span>
              <span className="mt-2 px-4 font-display text-[0.55rem] tracking-[0.2em] text-gold-light/90 sm:text-[0.65rem]">
                СТРАТЕГІЧНА МЕТА
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ───────────── Віхи ───────────── */

const milestones = [
  ['Рік I', 'Затверджено концепцію розроблення концепції розвитку.'],
  ['Рік II', 'Створено робочу групу з питань створення робочих груп.'],
  ['Рік III', 'Розпочато підготовку до початку реформи.'],
  ['Рік IV', 'Реформу успішно перенесено на наступний етап.'],
  ['Рік V', 'Оновлено стратегію досягнення умов для оновлення стратегії.'],
  ['Рік ∞', 'Наступний етап.'],
]

export function History() {
  return (
    <section id="history" className="relative bg-cream py-28 md:py-36">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal className="text-center">
          <Eyebrow>Історія</Eyebrow>
          <h2 className="mt-5 font-display text-4xl text-burgundy md:text-5xl">
            Віхи <span className="gold-text">становлення</span>
          </h2>
          <Ornament className="mx-auto my-10 max-w-xs" />
        </Reveal>

        <div className="relative mt-10">
          <div className="absolute top-0 bottom-0 left-4 w-px bg-gradient-to-b from-gold/0 via-gold to-gold/0 md:left-1/2" />
          {milestones.map(([year, text], i) => (
            <Reveal key={year} delay={0.05} className={`relative mb-14 pl-14 md:w-1/2 md:pl-0 ${i % 2 ? 'md:ml-auto md:pl-14' : 'md:pr-14 md:text-right'}`}>
              <span
                className={`absolute top-2 left-[10px] h-3 w-3 rotate-45 border border-gold bg-burgundy md:left-auto ${
                  i % 2 ? 'md:-left-[6px]' : 'md:-right-[6px]'
                }`}
              />
              <div className="font-display text-sm tracking-[0.3em] text-gold-dark">{year}</div>
              <p className={`mt-2 text-2xl leading-snug ${i === milestones.length - 1 ? 'italic text-burgundy' : 'text-ink/85'}`}>{text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ───────────── Вступ ───────────── */

const stages = [
  'Підготовка до подання заявки',
  'Погодження підготовки',
  'Формування передумов погодження',
  'Оновлення критеріїв формування',
  'Створення умов для оновлення',
]

export function Admission() {
  const [running, setRunning] = useState(false)
  const [stage, setStage] = useState(1)
  const [progress, setProgress] = useState(0)
  const [pause, setPause] = useState(false)

  useEffect(() => {
    if (!running || pause) return
    const id = setInterval(() => {
      setProgress((p) => {
        const next = p + Math.random() * 3.2 * (1 - p / 110)
        if (next >= 99) {
          setPause(true)
          return 99
        }
        return next
      })
    }, 60)
    return () => clearInterval(id)
  }, [running, pause])

  useEffect(() => {
    if (!pause) return
    const id = setTimeout(() => {
      setStage((s) => s + 1)
      setProgress(0)
      setPause(false)
    }, 1600)
    return () => clearTimeout(id)
  }, [pause])

  return (
    <section id="admission" className="paper relative py-28 md:py-36">
      <div className="mx-auto max-w-3xl px-6">
        <Reveal className="text-center">
          <Eyebrow>Приймальна комісія</Eyebrow>
          <h2 className="mt-5 font-display text-4xl text-burgundy md:text-5xl">
            Вступ до <span className="gold-text">становлення</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-xl text-ink/70">
            Подання заявки відбувається в автоматизованому режимі. Середній термін розгляду — завжди далі.
          </p>
        </Reveal>

        <Reveal delay={0.15} className="mt-14">
          <div className="relative overflow-hidden rounded-3xl border border-gold/50 bg-cream p-8 shadow-[0_30px_80px_-30px_rgba(122,15,29,.45)] md:p-12">
            <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-gold/10 blur-3xl" />

            {!running ? (
              <div className="text-center">
                <img src={crest} alt="" className="mx-auto h-28 w-28 object-contain" />
                <button
                  onClick={() => setRunning(true)}
                  className="group relative mt-8 cursor-pointer overflow-hidden rounded-full bg-burgundy px-10 py-4 font-display text-xs tracking-[0.25em] text-gold-light shadow-[0_10px_30px_-10px_rgba(122,15,29,.7)]"
                >
                  <span className="relative z-10">Подати заявку на становлення</span>
                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-gold/40 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
                </button>
                <p className="mt-5 font-serif italic text-ink/50">Жодних даних не потрібно. Достатньо готовності рухатися далі.</p>
              </div>
            ) : (
              <div>
                <div className="flex items-baseline justify-between">
                  <span className="font-display text-xs tracking-[0.25em] text-gold-dark">ЕТАП {stage} З ∞</span>
                  <span className="font-display text-sm tabular-nums text-burgundy">{Math.floor(progress)}%</span>
                </div>
                <AnimatePresence mode="wait">
                  <motion.p
                    key={stage + (pause ? '-p' : '')}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.4 }}
                    className="mt-4 min-h-[2.5rem] font-display text-xl text-burgundy md:text-2xl"
                  >
                    {pause ? 'Відкрито перспективу подальшого етапу' : stages[(stage - 1) % stages.length]}
                  </motion.p>
                </AnimatePresence>
                <div className="mt-6 h-2 overflow-hidden rounded-full bg-burgundy/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-gold-dark via-gold to-gold-light transition-[width] duration-150"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="mt-6 text-center font-serif text-lg italic text-ink/55">
                  {pause ? 'Кожне досягнення є передумовою наступного досягнення.' : 'Будь ласка, не залишайте сторінку. Або залишайте — це нічого не змінить.'}
                </p>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ───────────── Футер ───────────── */

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-burgundy-dark pt-24 pb-10 text-cream">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-14 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-4">
              <div className="rounded-full bg-cream p-1.5">
                <img src={crest} alt="" className="h-14 w-14 object-contain" />
              </div>
              <div>
                <div className="font-display tracking-[0.2em] text-gold-light">UNIVERSITAS INFINITA</div>
                <div className="font-serif italic text-cream/60">Semper ultra, nusquam</div>
              </div>
            </div>
            <p className="mt-6 max-w-xs text-lg text-cream/60">Інституційне втілення безперервного становлення.</p>
          </div>
          {[
            ['Адреса', ['вул. Становлення, ∞', 'Корпус передумов, ауд. ∞+1']],
            ['Приймальна комісія', ['Працює завжди далі', 'Без вихідних і без завершення']],
            ['Розділи', ['Місія', 'Стратегія', 'Віхи', 'Вступ']],
          ].map(([h, rows]) => (
            <div key={h}>
              <div className="font-display text-xs tracking-[0.25em] text-gold uppercase">{h}</div>
              <ul className="mt-5 space-y-2 text-lg text-cream/70">
                {rows.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-gold/20 pt-8 text-sm text-cream/45 md:flex-row">
          <span>© MMXXVI — ∞ Universitas Infinita. Усі права перебувають у процесі становлення.</span>
          <span className="italic">Вигаданий університет · навчальний приклад</span>
        </div>
      </div>

      <div className="pointer-events-none absolute -bottom-16 left-1/2 -translate-x-1/2 select-none font-display text-[18rem] leading-none text-gold/[0.05]">
        ∞
      </div>
    </footer>
  )
}
