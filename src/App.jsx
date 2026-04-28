import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  BadgeDollarSign,
  CheckCircle2,
  Clock3,
  Gem,
  Layers3,
  Mail,
  MapPin,
  ScanLine,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  UserRound,
} from 'lucide-react'
import logoMark from './assets/nostra-logo.jpeg'
import shortsBack from './assets/shorts-back.jpg'
import shortsFront from './assets/shorts-front.jpg'
import topBack from './assets/top-back.jpg'
import topFront from './assets/top-front.jpg'
import topFrontAlt from './assets/top-front-alt.jpg'

const ACCESS_CODE = 'NOSTRA'
const LAUNCH_DATE = new Date('2026-05-10T00:00:00+02:00')
const RESERVATION_KEY = 'nostra-online-reservations'

const pillars = [
  {
    title: 'High Quality',
    copy:
      'Structured fits, durable fabrics, and careful finishing that keep the silhouette sharp over time.',
    icon: ShieldCheck,
  },
  {
    title: 'Unique Design',
    copy:
      'A Moroccan monochrome streetwear language that feels calm, bold, and instantly identifiable.',
    icon: Sparkles,
  },
  {
    title: 'Fair Pricing',
    copy:
      'Luxury attitude without artificial inflation, keeping the first ensemble reachable for the community.',
    icon: BadgeDollarSign,
  },
]

const sizes = ['S', 'M', 'L', 'XL']
const heroFacts = [
  { value: '01', label: 'First drop only' },
  { value: 'BW', label: 'Black and white identity' },
  { value: 'MA', label: 'Moroccan direction' },
]
const experienceNotes = [
  {
    title: 'Editorial Minimalism',
    copy: 'Large type, sharp framing, and a calm luxury rhythm inspired by campaign lookbooks.',
    icon: Layers3,
  },
  {
    title: 'Luxury Street Energy',
    copy: 'A deliberate blend of athletic codes, premium restraint, and confident silhouette design.',
    icon: Gem,
  },
  {
    title: 'Digital Reservation',
    copy: 'A live online reservation desk that keeps entries stored and visible after reload.',
    icon: ScanLine,
  },
]

function getTimeLeft() {
  const diff = LAUNCH_DATE.getTime() - Date.now()

  if (diff <= 0) {
    return {
      days: '00',
      hours: '00',
      minutes: '00',
      seconds: '00',
    }
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
  const minutes = Math.floor((diff / (1000 * 60)) % 60)
  const seconds = Math.floor((diff / 1000) % 60)

  return {
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
  }
}

function formatReservationDate(timestamp) {
  return new Intl.DateTimeFormat('fr-FR', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(timestamp))
}

function App() {
  const [gateValue, setGateValue] = useState('')
  const [isUnlocked, setIsUnlocked] = useState(false)
  const [timeLeft, setTimeLeft] = useState(getTimeLeft)
  const [isBackView, setIsBackView] = useState(false)
  const [reservations, setReservations] = useState([])
  const [submittedName, setSubmittedName] = useState('')
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    city: '',
    size: 'M',
    quantity: '1',
  })

  useEffect(() => {
    const storedReservations = window.localStorage.getItem(RESERVATION_KEY)
    if (storedReservations) {
      try {
        const parsed = JSON.parse(storedReservations)
        if (Array.isArray(parsed)) {
          setReservations(parsed)
        }
      } catch {
        window.localStorage.removeItem(RESERVATION_KEY)
      }
    }

    const timer = window.setInterval(() => {
      setTimeLeft(getTimeLeft())
    }, 1000)

    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    if (gateValue.trim().toUpperCase() === ACCESS_CODE) {
      setIsUnlocked(true)
    }
  }, [gateValue])

  const currentLook = isBackView
    ? {
        label: 'Back View',
        tee: topBack,
        shorts: shortsBack,
        note:
          'The reverse side carries the monogram architecture and gives the ensemble its strongest signature.',
      }
    : {
        label: 'Front View',
        tee: topFront,
        shorts: shortsFront,
        note:
          'The front stays elegant and quiet, with a refined balance between sport codes and luxury restraint.',
      }

  const countdownItems = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ]

  const reservationCount = reservations.length
  const recentReservations = reservations.slice(0, 4)

  function handleChange(field, value) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    const trimmedName = form.fullName.trim()
    const trimmedEmail = form.email.trim()
    const trimmedCity = form.city.trim()

    if (!trimmedName || !trimmedEmail || !trimmedCity) {
      return
    }

    const nextReservation = {
      id: `${Date.now()}`,
      fullName: trimmedName,
      email: trimmedEmail,
      city: trimmedCity,
      size: form.size,
      quantity: form.quantity,
      createdAt: Date.now(),
    }

    const nextReservations = [nextReservation, ...reservations]
    setReservations(nextReservations)
    window.localStorage.setItem(
      RESERVATION_KEY,
      JSON.stringify(nextReservations),
    )

    setSubmittedName(trimmedName)
    setForm({
      fullName: '',
      email: '',
      city: '',
      size: 'M',
      quantity: '1',
    })
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-black text-white">
      <div className="pointer-events-none absolute inset-0 opacity-90">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(255,255,255,0.12),transparent_25%),radial-gradient(circle_at_85%_25%,rgba(255,255,255,0.06),transparent_20%),radial-gradient(circle_at_50%_100%,rgba(255,255,255,0.07),transparent_25%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-[size:54px_54px]" />
        <div className="grain-overlay absolute inset-0" />
      </div>

      <main className="relative z-10">
        <header className="border-b border-white/10 bg-black/80 backdrop-blur-xl">
          <div className="mx-auto max-w-7xl px-6 py-5 lg:px-10">
            <div className="flex flex-col gap-5">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <img
                    src={logoMark}
                    alt="NOSTRA logo"
                    className="h-14 w-14 rounded-full border border-white/10 object-cover"
                  />
                  <div>
                    <p className="eyebrow">Moroccan Streetwear House</p>
                    <h1 className="font-display text-3xl uppercase tracking-[0.28em] text-white sm:text-4xl">
                      NOSTRA
                    </h1>
                  </div>
                </div>

                <div className="hidden items-center gap-6 text-xs uppercase tracking-[0.32em] text-white/50 md:flex">
                  <a href="#founder" className="transition hover:text-white">
                    Founder
                  </a>
                  <a href="#ensemble" className="transition hover:text-white">
                    Ensemble
                  </a>
                  <a href="#reserve" className="transition hover:text-white">
                    Reserve
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                {countdownItems.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] px-4 py-4 text-center shadow-[0_0_40px_rgba(255,255,255,0.04)]"
                  >
                    <p className="font-display text-4xl uppercase tracking-[0.14em] text-white">
                      {item.value}
                    </p>
                    <p className="mt-1 text-[0.65rem] uppercase tracking-[0.36em] text-white/45">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between gap-4 text-xs uppercase tracking-[0.3em] text-white/45">
                <div className="flex items-center gap-2">
                  <Clock3 className="h-4 w-4" />
                  <span>Launch countdown active</span>
                </div>
                <span>May 10, 2026</span>
              </div>
            </div>
          </div>
        </header>

        <section className="overflow-hidden border-b border-white/10 py-3">
          <div className="marquee whitespace-nowrap text-xs uppercase tracking-[0.4em] text-white/35">
            <span className="mx-8">NOSTRA</span>
            <span className="mx-8">PAST MEETS FUTURE</span>
            <span className="mx-8">CASABLANCA</span>
            <span className="mx-8">FIRST ENSEMBLE</span>
            <span className="mx-8">ONLINE RESERVATION OPEN</span>
            <span className="mx-8">NOSTRA</span>
            <span className="mx-8">PAST MEETS FUTURE</span>
            <span className="mx-8">CASABLANCA</span>
            <span className="mx-8">FIRST ENSEMBLE</span>
            <span className="mx-8">ONLINE RESERVATION OPEN</span>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-10 lg:px-10 lg:py-16">
          <div className="grid gap-6 xl:grid-cols-[1.18fr_0.82fr]">
            <motion.article
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65 }}
              className="panel spotlight-border relative overflow-hidden p-8 sm:p-10 lg:p-12"
            >
              <div className="ambient-orb absolute -left-16 top-10 h-48 w-48 rounded-full bg-white/10 blur-3xl" />
              <div className="ambient-orb absolute bottom-0 right-0 h-56 w-56 rounded-full bg-white/5 blur-3xl" />
              <div className="relative">
                <p className="eyebrow">Campaign 2026 / Nostra</p>
                <div className="mt-6 flex flex-wrap items-start justify-between gap-6">
                  <div className="max-w-4xl">
                    <h2 className="font-display text-[3.5rem] uppercase leading-[0.88] tracking-[0.18em] text-white sm:text-[5rem] lg:text-[6.75rem]">
                      Streetwear
                      <br />
                      with quiet
                      <br />
                      power
                    </h2>
                    <p className="mt-6 max-w-2xl text-base leading-8 text-white/68 sm:text-lg">
                      A sharper NOSTRA presence with an editorial silhouette,
                      monochrome atmosphere, and a digital reservation flow
                      designed to feel premium from the first second.
                    </p>
                  </div>

                  <div className="flex min-w-[12rem] flex-col gap-3">
                    <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-4">
                      <p className="text-[0.65rem] uppercase tracking-[0.35em] text-white/40">
                        Launch Mode
                      </p>
                      <p className="mt-2 text-sm uppercase tracking-[0.28em] text-white/75">
                        Reservation open
                      </p>
                    </div>
                    <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-4">
                      <p className="text-[0.65rem] uppercase tracking-[0.35em] text-white/40">
                        Product
                      </p>
                      <p className="mt-2 text-sm uppercase tracking-[0.28em] text-white/75">
                        First ensemble
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-10 grid gap-4 sm:grid-cols-3">
                  {heroFacts.map((fact) => (
                    <div
                      key={fact.label}
                      className="rounded-[1.5rem] border border-white/10 bg-black/40 p-5 backdrop-blur-sm"
                    >
                      <p className="font-display text-4xl uppercase tracking-[0.16em] text-white">
                        {fact.value}
                      </p>
                      <p className="mt-2 text-xs uppercase tracking-[0.32em] text-white/45">
                        {fact.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.article>

            <motion.article
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className="panel relative overflow-hidden p-6 sm:p-8"
            >
              <div className="absolute inset-x-8 top-8 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
              <div className="absolute inset-x-8 bottom-8 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
              <p className="eyebrow">Design Language</p>
              <div className="mt-6 space-y-4">
                {experienceNotes.map((note, index) => {
                  const Icon = note.icon

                  return (
                    <div
                      key={note.title}
                      className={`rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-5 transition duration-300 hover:-translate-y-1 hover:bg-white/[0.05] ${
                        index === 1 ? 'float-slow' : ''
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <p className="text-sm uppercase tracking-[0.28em] text-white">
                          {note.title}
                        </p>
                      </div>
                      <p className="mt-4 text-sm leading-7 text-white/62">
                        {note.copy}
                      </p>
                    </div>
                  )
                })}
              </div>
            </motion.article>
          </div>
        </section>

        <section
          id="founder"
          className="mx-auto max-w-7xl px-6 py-10 lg:px-10 lg:py-16"
        >
          <div className="grid gap-6 xl:grid-cols-[1.12fr_0.88fr]">
            <motion.article
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="panel p-8 sm:p-10"
            >
              <p className="eyebrow">Portfolio / Founder</p>
              <h2 className="mt-6 font-display text-5xl uppercase leading-[0.9] tracking-[0.2em] text-white sm:text-6xl lg:text-7xl">
                Oussama
                <br />
                Anssar
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-8 text-white/68 sm:text-lg">
                NOSTRA is built as a luxury-minimalist streetwear brand from
                Morocco, where every release stays monochrome, precise, and
                emotionally controlled. The first launch is meant to feel clean,
                rare, and memorable.
              </p>

              <div className="mt-8 grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-2">
                <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-5">
                  <p className="eyebrow">Creative Lead</p>
                  <div className="mt-4 flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.04]">
                      <UserRound className="h-5 w-5" />
                    </div>
                    <p className="text-sm uppercase tracking-[0.26em] text-white/75">
                      Founder Vision
                    </p>
                  </div>
                </div>
                <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-5">
                  <p className="eyebrow">Brand Intent</p>
                  <p className="mt-4 text-sm leading-7 text-white/68">
                    Past codes, future attitude, and a silhouette that feels
                    quiet but premium.
                  </p>
                </div>
              </div>
            </motion.article>

            <motion.article
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="panel overflow-hidden p-6 sm:p-8"
            >
              <div className="flex items-center justify-between gap-4">
                <p className="eyebrow">Signature Board</p>
                <span className="rounded-full border border-white/10 px-3 py-1 text-[0.65rem] uppercase tracking-[0.34em] text-white/45">
                  Monochrome only
                </span>
              </div>

              <img
                src={logoMark}
                alt="NOSTRA signature visual"
                className="mt-5 h-[26rem] w-full rounded-[1.75rem] border border-white/10 object-cover"
              />

              <div className="mt-5 flex items-center justify-between gap-4 border-t border-white/10 pt-5">
                <p className="text-sm uppercase tracking-[0.32em] text-white/45">
                  Past meets future
                </p>
                <p className="text-sm uppercase tracking-[0.32em] text-white/45">
                  Casablanca direction
                </p>
              </div>
            </motion.article>
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon

              return (
                <motion.article
                  key={pillar.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.15 + index * 0.08 }}
                  className="panel card-lift p-6 sm:p-7"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.04]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-6 font-display text-3xl uppercase tracking-[0.16em] text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-white/65 sm:text-base">
                    {pillar.copy}
                  </p>
                </motion.article>
              )
            })}
          </div>
        </section>

        <section
          id="ensemble"
          className="mx-auto max-w-7xl px-6 py-8 lg:px-10 lg:py-16"
        >
          <div className="grid gap-6 xl:grid-cols-[1fr_0.82fr]">
            <article className="panel spotlight-border p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
                <div>
                  <p className="eyebrow">First Drop</p>
                  <h3 className="mt-3 font-display text-3xl uppercase tracking-[0.18em] text-white">
                    First Ensemble
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setIsBackView((current) => !current)}
                  className="rounded-full border border-white px-5 py-3 text-xs uppercase tracking-[0.32em] text-white transition hover:bg-white hover:text-black"
                >
                  Show {isBackView ? 'front' : 'back'}
                </button>
              </div>

              <div
                className="mt-6 grid gap-4 md:grid-cols-[1.18fr_0.82fr]"
                onMouseEnter={() => setIsBackView(true)}
                onMouseLeave={() => setIsBackView(false)}
              >
                <motion.div
                  key={`tee-${currentLook.label}`}
                  initial={{ opacity: 0.85 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="card-lift rounded-[1.75rem] border border-white/10 bg-[#050505] p-4"
                >
                  <img
                    src={currentLook.tee}
                    alt={`NOSTRA top ${currentLook.label.toLowerCase()}`}
                    className="h-full w-full rounded-[1.25rem] object-cover"
                  />
                </motion.div>

                <motion.div
                  key={`shorts-${currentLook.label}`}
                  initial={{ opacity: 0.85 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="card-lift rounded-[1.75rem] border border-white/10 bg-[#050505] p-4"
                >
                  <img
                    src={currentLook.shorts}
                    alt={`NOSTRA shorts ${currentLook.label.toLowerCase()}`}
                    className="h-full w-full rounded-[1.25rem] object-cover"
                  />
                </motion.div>
              </div>

              <div className="mt-6 flex flex-col gap-2 border-t border-white/10 pt-5 text-sm uppercase tracking-[0.3em] text-white/45 sm:flex-row sm:items-center sm:justify-between">
                <span>{currentLook.label}</span>
                <span>Hover the card to reveal the back view</span>
              </div>
            </article>

            <div className="grid gap-6">
              <article className="panel card-lift p-8">
                <p className="eyebrow">Look Notes</p>
                <h3 className="mt-4 section-heading text-3xl md:text-4xl">
                  Luxury sports minimalism
                </h3>
                <p className="mt-5 text-base leading-8 text-white/68">
                  {currentLook.note}
                </p>
                <div className="mt-8 flex items-center gap-3 text-sm uppercase tracking-[0.28em] text-white/45">
                  <ArrowRight className="h-4 w-4" />
                  <span>Sweatshirt and shorts ensemble</span>
                </div>
              </article>

              <article className="panel card-lift overflow-hidden">
                <img
                  src={topFrontAlt}
                  alt="NOSTRA front product detail"
                  className="h-64 w-full object-cover sm:h-72"
                />
                <div className="p-8">
                  <p className="eyebrow">Detail Frame</p>
                  <p className="mt-4 text-base leading-8 text-white/68">
                    The line-work stays crisp, the shape stays clean, and the
                    visual language remains disciplined from every angle.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-8 lg:px-10 lg:py-10">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="panel card-lift p-6">
              <p className="eyebrow">Reservation Status</p>
              <div className="mt-4 flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 text-white" />
                <p className="text-sm uppercase tracking-[0.3em] text-white/75">
                  Online reservations open
                </p>
              </div>
            </div>
            <div className="panel card-lift p-6">
              <p className="eyebrow">Reserved Entries</p>
              <p className="mt-4 font-display text-4xl uppercase tracking-[0.16em] text-white">
                {String(reservationCount).padStart(2, '0')}
              </p>
            </div>
            <div className="panel card-lift p-6">
              <p className="eyebrow">Drop Format</p>
              <p className="mt-4 text-sm uppercase tracking-[0.3em] text-white/75">
                Limited first wave access
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-4 lg:px-10 lg:py-8">
          <div className="panel spotlight-border grid gap-6 p-8 md:grid-cols-[0.7fr_1.3fr] md:items-center sm:p-10">
            <div>
              <p className="eyebrow">Atmosphere</p>
              <h3 className="mt-4 font-display text-4xl uppercase leading-none tracking-[0.18em] text-white md:text-5xl">
                Built to
                <br />
                impress
              </h3>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-5">
                <p className="text-[0.65rem] uppercase tracking-[0.35em] text-white/45">
                  Visual Mood
                </p>
                <p className="mt-3 text-sm leading-7 text-white/68">
                  Dark editorial mood with light accents and luxury spacing.
                </p>
              </div>
              <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-5">
                <p className="text-[0.65rem] uppercase tracking-[0.35em] text-white/45">
                  Brand Feel
                </p>
                <p className="mt-3 text-sm leading-7 text-white/68">
                  Quiet confidence, premium restraint, and fashion-first identity.
                </p>
              </div>
              <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-5">
                <p className="text-[0.65rem] uppercase tracking-[0.35em] text-white/45">
                  User Impact
                </p>
                <p className="mt-3 text-sm leading-7 text-white/68">
                  A sharper page that feels more memorable and more shareable.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          id="reserve"
          className="mx-auto max-w-7xl px-6 pb-20 pt-8 lg:px-10"
        >
          <div className="grid gap-6 xl:grid-cols-[0.92fr_1.08fr]">
            <article className="panel card-lift p-8 sm:p-10">
              <p className="eyebrow">Online Reservation</p>
              <h2 className="mt-5 section-heading">Reserve your ensemble</h2>
              <p className="mt-5 text-base leading-8 text-white/68">
                The reservation flow is live on the page and stays active after
                refresh. Each submission is saved locally so your online demo
                keeps working.
              </p>

              <div className="mt-8 space-y-4">
                {recentReservations.length > 0 ? (
                  recentReservations.map((reservation) => (
                    <div
                      key={reservation.id}
                      className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-4"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-sm uppercase tracking-[0.26em] text-white">
                          {reservation.fullName}
                        </p>
                        <span className="text-[0.65rem] uppercase tracking-[0.28em] text-white/45">
                          {formatReservationDate(reservation.createdAt)}
                        </span>
                      </div>
                      <div className="mt-3 flex flex-wrap gap-2 text-[0.68rem] uppercase tracking-[0.25em] text-white/50">
                        <span>{reservation.city}</span>
                        <span>Size {reservation.size}</span>
                        <span>Qty {reservation.quantity}</span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="rounded-[1.5rem] border border-dashed border-white/15 bg-white/[0.02] p-5 text-sm leading-7 text-white/55">
                    No reservations yet. Submit the first one and it will stay
                    visible here.
                  </div>
                )}
              </div>
            </article>

            <article className="panel spotlight-border p-8 sm:p-10">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="eyebrow">Secure Form</p>
                  <h3 className="mt-4 font-display text-3xl uppercase tracking-[0.18em] text-white">
                    Reservation Desk
                  </h3>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.04]">
                  <ShoppingBag className="h-5 w-5" />
                </div>
              </div>

              <form onSubmit={handleSubmit} className="mt-8 grid gap-5">
                <label className="block">
                  <span className="eyebrow">Full Name</span>
                  <div className="mt-3 flex items-center rounded-full border border-white/20 bg-white/[0.02] px-5">
                    <UserRound className="h-4 w-4 text-white/45" />
                    <input
                      type="text"
                      value={form.fullName}
                      onChange={(event) =>
                        handleChange('fullName', event.target.value)
                      }
                      placeholder="Your full name"
                      className="w-full bg-transparent px-4 py-4 text-white outline-none placeholder:text-white/20"
                    />
                  </div>
                </label>

                <label className="block">
                  <span className="eyebrow">Email</span>
                  <div className="mt-3 flex items-center rounded-full border border-white/20 bg-white/[0.02] px-5">
                    <Mail className="h-4 w-4 text-white/45" />
                    <input
                      type="email"
                      value={form.email}
                      onChange={(event) =>
                        handleChange('email', event.target.value)
                      }
                      placeholder="your@email.com"
                      className="w-full bg-transparent px-4 py-4 text-white outline-none placeholder:text-white/20"
                    />
                  </div>
                </label>

                <label className="block">
                  <span className="eyebrow">City</span>
                  <div className="mt-3 flex items-center rounded-full border border-white/20 bg-white/[0.02] px-5">
                    <MapPin className="h-4 w-4 text-white/45" />
                    <input
                      type="text"
                      value={form.city}
                      onChange={(event) =>
                        handleChange('city', event.target.value)
                      }
                      placeholder="Casablanca, Rabat..."
                      className="w-full bg-transparent px-4 py-4 text-white outline-none placeholder:text-white/20"
                    />
                  </div>
                </label>

                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="eyebrow">Size</span>
                    <select
                      value={form.size}
                      onChange={(event) => handleChange('size', event.target.value)}
                      className="mt-3 w-full rounded-full border border-white/20 bg-white/[0.02] px-5 py-4 text-white outline-none"
                    >
                      {sizes.map((size) => (
                        <option key={size} value={size} className="bg-black">
                          {size}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block">
                    <span className="eyebrow">Quantity</span>
                    <select
                      value={form.quantity}
                      onChange={(event) =>
                        handleChange('quantity', event.target.value)
                      }
                      className="mt-3 w-full rounded-full border border-white/20 bg-white/[0.02] px-5 py-4 text-white outline-none"
                    >
                      <option value="1" className="bg-black">
                        1
                      </option>
                      <option value="2" className="bg-black">
                        2
                      </option>
                      <option value="3" className="bg-black">
                        3
                      </option>
                    </select>
                  </label>
                </div>

                <button
                  type="submit"
                  className="mt-2 rounded-full border border-white bg-white px-6 py-4 text-sm uppercase tracking-[0.32em] text-black transition hover:bg-transparent hover:text-white"
                >
                  Confirm Reservation
                </button>
              </form>

              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="text-xs uppercase tracking-[0.32em] text-white/45">
                  Confirmation
                </p>
                <p className="mt-3 text-sm leading-7 text-white/68">
                  {submittedName
                    ? `${submittedName}, your reservation has been saved and remains active on this page after reload.`
                    : 'Each reservation is stored locally in the browser so the online flow keeps working in the demo.'}
                </p>
              </div>
            </article>
          </div>
        </section>

        <footer className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 text-xs uppercase tracking-[0.32em] text-white/38 lg:flex-row lg:items-center lg:justify-between lg:px-10">
            <span>NOSTRA / Past Meets Future</span>
            <span>Moroccan streetwear concept landing page</span>
            <span>First ensemble reservation active</span>
          </div>
        </footer>
      </main>

      {!isUnlocked && (
        <div className="fixed inset-0 z-50 flex min-h-screen items-center justify-center overflow-hidden bg-black/95 px-6 backdrop-blur-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="panel w-full max-w-xl px-6 py-10 text-center sm:px-10"
          >
            <img
              src={logoMark}
              alt="NOSTRA logo"
              className="mx-auto mb-8 h-28 w-28 rounded-full border border-white/10 object-cover sm:h-32 sm:w-32"
            />
            <p className="eyebrow">Private Entry</p>
            <h2 className="mt-4 font-display text-4xl uppercase tracking-[0.26em] text-white sm:text-5xl">
              Type NOSTRA
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-white/60 sm:text-base">
              Unlock the collection preview and access the online reservation
              desk.
            </p>

            <input
              autoFocus
              type="text"
              value={gateValue}
              onChange={(event) => setGateValue(event.target.value.toUpperCase())}
              placeholder="NOSTRA"
              className="mt-8 w-full rounded-full border border-white/20 bg-transparent px-6 py-4 text-center text-lg uppercase tracking-[0.45em] text-white outline-none transition placeholder:text-white/20 focus:border-white"
            />

            <button
              type="button"
              onClick={() => {
                if (gateValue.trim().toUpperCase() === ACCESS_CODE) {
                  setIsUnlocked(true)
                }
              }}
              className="mt-5 w-full rounded-full border border-white bg-white px-6 py-4 text-sm uppercase tracking-[0.32em] text-black transition hover:bg-transparent hover:text-white"
            >
              Unlock NOSTRA
            </button>

            <p className="mt-4 text-xs uppercase tracking-[0.34em] text-white/40">
              Type exactly NOSTRA
            </p>
          </motion.div>
        </div>
      )}
    </div>
  )
}

export default App
