"use client"

import Image from 'next/image'
import { motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'

const basePrice = 249
const accessoryPrice = 39

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

export default function Page() {
  const router = useRouter()
  const [qtySoap, setQtySoap] = useState(1)
  const [qtySponge, setQtySponge] = useState(0)
  const total = useMemo(() => qtySoap * basePrice + qtySponge * accessoryPrice, [qtySoap, qtySponge])

  async function onCheckout() {
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: { soap: qtySoap, sponge: qtySponge } }),
      })
      if (!res.ok) throw new Error('Checkout feilet')
      const data = await res.json()
      if (data?.url) window.location.href = data.url
    } catch (e) {
      console.error(e)
      alert('Noe gikk galt med betalingen. Prøv igjen.')
    }
  }

  return (
  <main className="min-h-screen bg-[#FAF8F5] font-sans flex flex-col justify-center">
      {/* Gradient background for subtle depth */}
      <div className="pointer-events-none fixed inset-0 -z-10 bg-gradient-to-t from-[#f5e9d7] via-[#FAF8F5] to-[#FAF8F5]" />


      {/* Main two-column layout */}
  <section className="mx-auto grid max-w-6xl grid-cols-1 md:grid-cols-2 gap-6 px-4 py-4 md:py-8 items-center flex-1">
        {/* Left: Product presentation */}
  <div className="flex flex-col items-center justify-center gap-2">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative w-full flex flex-col items-center"
          >
            {/* Realistic jar, angled, shadow */}
            <div className="relative">
              <Image
                src="/2clean.png"
                alt="2 Clean Universal"
                width={420}
                height={320}
                className="w-[340px] md:w-[420px] drop-shadow-2xl"
                priority
              />
            </div>
            <h1 className="mt-4 text-2xl md:text-3xl font-extrabold text-[#0E472E] text-center tracking-tight">2 Clean Universal</h1>
            <p className="mt-2 mb-4 text-sm md:text-base text-brand-dark/80 text-center max-w-md">Naturlig, bærekraftig og utrolig drøy.</p>
            {/* Eco badges */}
            <div className="flex flex-row items-center justify-center gap-6">
              <Feature icon="/leaf.svg" label="100 % naturlig" />
              <Feature icon="/recycle.svg" label="Ubegrenset holdbarhet" />
              <Feature icon="/drop.svg" label="Utrolig drøy" />
            </div>
          </motion.div>
        </div>

        {/* Right: Checkout card */}
        <motion.aside
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative flex flex-col justify-center items-center"
        >
          <div className="card w-full max-w-md rounded-2xl bg-white shadow-2xl p-4 md:p-6">
            <h2 className="text-xl font-bold text-[#0E472E] mb-1">2 Clean Universal</h2>
            <p className="mb-2 text-xs text-brand-dark/70">Rengjørings- & polermiddel | 500 ml</p>
            <hr className="my-2 border-black/10" />
            <div className="mb-2 flex items-center justify-between text-xs">
              <span>Antall såper</span>
              <Quantity value={qtySoap} onChange={setQtySoap} min={1} />
            </div>
            <div className="mb-2 flex items-center gap-2">
              <input
                type="checkbox"
                id="sponge"
                checked={qtySponge > 0}
                onChange={e => setQtySponge(e.target.checked ? 1 : 0)}
                className="size-5 accent-brand-orange"
              />
              <label htmlFor="sponge" className="text-sm font-medium text-brand-dark cursor-pointer">Eco Sponge <span className="text-xs text-brand-dark/60">(+{accessoryPrice} NOK)</span></label>
            </div>
            <div className="flex items-center justify-between text-base font-semibold mb-4">
              <span>Total:</span>
              <span>{total} NOK</span>
            </div>
            <button onClick={onCheckout} className="btn-primary w-full py-3 text-base font-bold rounded-full bg-[#FF6A00] text-white hover:bg-orange-500 transition">Fullfør kjøp <span aria-hidden>→</span></button>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-xs font-semibold text-black/50">
              <span>Vipps</span>
              <span>Apple&nbsp;Pay</span>
              <span>Stripe</span>
            </div>
          </div>
        </motion.aside>
      </section>

      {/* Footer */}
      <footer className="border-t border-black/10 py-4 text-center text-xs text-black/60">
        <div className="mx-auto max-w-6xl px-4">
          <p>© 2025 Mr.Fix | Miljøsertifisert | Personvern</p>
        </div>
      </footer>
    </main>
  )
}

function Feature({ icon, label }: { icon: string; label: string }) {
  return (
    <div className="text-center">
      <div className="mx-auto grid size-14 place-items-center rounded-full border border-black/10 bg-white">
        <Image src={icon} alt="" width={28} height={28} />
      </div>
      <p className="mt-3 text-sm font-medium text-brand-dark">{label}</p>
    </div>
  )
}

function Quantity({ value, onChange, min = 0, max = 99 }: { value: number; onChange: (v: number) => void; min?: number; max?: number }) {
  return (
    <div className="inline-flex items-center rounded-full border border-black/10 bg-white">
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        className="h-8 w-8 rounded-full text-lg leading-none text-brand-green hover:bg-brand-beige"
        aria-label="Mindre"
      >
        −
      </button>
      <span className="w-10 text-center text-sm font-semibold">{value}</span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        className="h-8 w-8 rounded-full text-lg leading-none text-brand-green hover:bg-brand-beige"
        aria-label="Mer"
      >
        +
      </button>
    </div>
  )
}
