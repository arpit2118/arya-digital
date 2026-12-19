import { ArrowRight, Clock, Droplets, Flower2, Hand, MapPin, Menu, Phone, Scissors, Sparkles } from 'lucide-react'
import { Bottles, Photo, Profile } from './art'

const ivory = '#F7F1EB'
const taupe = '#B98E6E'
const espresso = '#3B302A'
const blush = '#EAD3C6'
const serif = 'font-serif'

function Wordmark({ size = 26 }: { size?: number }) {
  return (
    <div className="leading-none" style={{ color: espresso }}>
      <p className={`${serif} tracking-[0.35em]`} style={{ fontSize: size }}>AURA</p>
      <p className="mt-1 text-[9px] tracking-[0.42em]" style={{ color: taupe }}>SKIN &amp; BEAUTY</p>
    </div>
  )
}

const services = [
  { i: Sparkles, t: 'Facials & Skin Care', d: 'Hydrating and brightening facial treatments.' },
  { i: Scissors, t: 'Hair Styling', d: 'Cuts, colour and styling for every occasion.' },
  { i: Hand, t: 'Nail Care', d: 'Manicures, pedicures and nail art.' },
  { i: Flower2, t: 'Spa Rituals', d: 'Relaxing body treatments and massages.' },
]

export function BeautyDesktop() {
  return (
    <div className="font-sans" style={{ background: ivory, color: espresso }}>
      <div className="flex items-center justify-between px-16 py-7">
        <Wordmark />
        <div className="flex gap-10 text-[13px] tracking-[0.18em] uppercase" style={{ color: `${espresso}B3` }}>
          <span style={{ color: espresso }}>Treatments</span>
          <span>About</span>
          <span>Gallery</span>
          <span>Contact</span>
        </div>
        <span className="rounded-full px-6 py-3 text-[12px] tracking-[0.18em] text-white uppercase" style={{ background: espresso }}>
          Book Appointment
        </span>
      </div>
      {/* Hero */}
      <div className="grid grid-cols-[1.05fr_1fr] items-center gap-16 px-16 pt-10 pb-24">
        <div>
          <p className="text-[12px] tracking-[0.4em]" style={{ color: taupe }}>SKIN · HAIR · WELLNESS</p>
          <p className={`${serif} mt-6 text-[74px] leading-[1.02]`}>
            Feel radiant in <span className="italic" style={{ color: taupe }}>your own</span> skin.
          </p>
          <p className="mt-6 max-w-[430px] text-[17px] leading-relaxed" style={{ color: `${espresso}A6` }}>
            Personalised beauty and skin treatments in a calm, welcoming space designed around you.
          </p>
          <div className="mt-10 flex items-center gap-6">
            <span className="rounded-full px-8 py-4 text-[13px] tracking-[0.18em] text-white uppercase" style={{ background: taupe }}>
              Book Appointment
            </span>
            <span className="flex items-center gap-2 text-[13px] tracking-[0.18em] uppercase">
              Our Treatments <ArrowRight className="size-4" />
            </span>
          </div>
        </div>
        <div className="relative h-[560px]">
          <Photo className="absolute top-0 right-6 h-full w-[400px] rounded-t-full" bg={`linear-gradient(180deg, ${blush} 0%, #D9B99B 100%)`}>
            <Profile className="absolute top-16 left-1/2 h-[330px] -translate-x-1/2 opacity-70" stroke="#F7F1EB" />
            <Bottles className="absolute right-6 bottom-4 left-6" />
          </Photo>
          <div className="absolute top-24 -left-2 size-28 rounded-full border" style={{ borderColor: taupe }} />
          <div className="absolute bottom-14 left-0 rounded-2xl bg-white/90 px-6 py-5 shadow-xl backdrop-blur">
            <p className="text-[11px] tracking-[0.25em]" style={{ color: taupe }}>NEW HERE?</p>
            <p className={`${serif} mt-1 text-[20px]`}>Skin consultation</p>
            <p className="mt-1 text-[12px]" style={{ color: `${espresso}99` }}>Find the right treatment for you</p>
          </div>
        </div>
      </div>
      {/* Services */}
      <div className="bg-white px-16 py-20">
        <div className="text-center">
          <p className="text-[12px] tracking-[0.4em]" style={{ color: taupe }}>OUR SERVICES</p>
          <p className={`${serif} mt-4 text-[48px]`}>Treatments for every ritual</p>
        </div>
        <div className="mt-12 grid grid-cols-4 gap-6">
          {services.map(({ i: I, t, d }, idx) => (
            <div key={t} className="rounded-[28px] p-7 text-center" style={{ background: idx === 0 ? blush : ivory }}>
              <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-white">
                <I className="size-6" style={{ color: taupe }} strokeWidth={1.5} />
              </span>
              <p className={`${serif} mt-6 text-[22px]`}>{t}</p>
              <p className="mt-2 text-[13px] leading-relaxed" style={{ color: `${espresso}99` }}>{d}</p>
              <p className="mt-5 text-[12px] tracking-[0.2em] uppercase" style={{ color: taupe }}>Explore</p>
            </div>
          ))}
        </div>
      </div>
      {/* Treatment detail */}
      <div className="grid grid-cols-2 items-center gap-16 px-16 py-20">
        <Photo className="h-[420px] rounded-[32px]" bg={`linear-gradient(150deg, #EAD3C6, ${taupe})`}>
          <Droplets className="absolute top-12 left-12 size-16 text-white/60" strokeWidth={1.2} />
          <Bottles className="absolute right-10 bottom-6 w-[70%]" />
        </Photo>
        <div>
          <p className="text-[12px] tracking-[0.4em]" style={{ color: taupe }}>SIGNATURE TREATMENT</p>
          <p className={`${serif} mt-4 text-[46px] leading-[1.08]`}>The Aura Glow Facial</p>
          <p className="mt-5 text-[16px] leading-relaxed" style={{ color: `${espresso}A6` }}>
            A gentle, multi-step facial that cleanses, hydrates and restores your skin&apos;s natural radiance.
          </p>
          <div className="mt-8 space-y-4">
            {['Skin analysis & consultation', 'Deep cleanse & exfoliation', 'Hydrating mask & massage'].map((s, i) => (
              <div key={s} className="flex items-center gap-4">
                <span className={`${serif} flex size-10 items-center justify-center rounded-full border text-[15px]`} style={{ borderColor: taupe, color: taupe }}>
                  {i + 1}
                </span>
                <span className="text-[15px]">{s}</span>
              </div>
            ))}
          </div>
          <p className="mt-8 flex items-center gap-2 text-[13px]" style={{ color: `${espresso}99` }}>
            <Clock className="size-4" style={{ color: taupe }} /> Approx. 60 minutes
          </p>
        </div>
      </div>
      {/* Gallery arches */}
      <div className="grid grid-cols-3 gap-6 px-16">
        {['linear-gradient(180deg,#EAD3C6,#B98E6E)', 'linear-gradient(180deg,#F3E6DA,#D9B99B)', 'linear-gradient(180deg,#D9B99B,#8C6A52)'].map((bg, i) => (
          <Photo key={i} className="h-72 rounded-t-full" bg={bg}>
            {i === 1 ? <Bottles className="absolute inset-x-8 bottom-4" /> : <Profile className="absolute top-10 left-1/2 h-56 -translate-x-1/2 opacity-60" stroke="#F7F1EB" />}
          </Photo>
        ))}
      </div>
      {/* CTA + contact */}
      <div className="mx-16 my-20 flex items-center justify-between rounded-[32px] px-14 py-12 text-white" style={{ background: espresso }}>
        <div>
          <p className={`${serif} text-[40px]`}>Your moment of calm awaits.</p>
          <p className="mt-2 text-[15px] text-white/60">Request an appointment and we&apos;ll confirm a time that suits you.</p>
        </div>
        <span className="rounded-full px-8 py-4 text-[13px] tracking-[0.18em] uppercase" style={{ background: taupe }}>
          Request Appointment
        </span>
      </div>
      <div className="flex items-center justify-between border-t px-16 py-8 text-[13px]" style={{ borderColor: `${espresso}1A`, color: `${espresso}99` }}>
        <Wordmark size={20} />
        <span className="flex items-center gap-2"><MapPin className="size-4" style={{ color: taupe }} /> Noida, Uttar Pradesh</span>
        <span className="flex items-center gap-2"><Phone className="size-4" style={{ color: taupe }} /> Call to book</span>
      </div>
    </div>
  )
}

export function BeautyMobile() {
  return (
    <div className="min-h-[844px] font-sans" style={{ background: ivory, color: espresso }}>
      <div className="flex items-center justify-between px-6 pt-12">
        <Wordmark size={20} />
        <Menu className="size-6" />
      </div>
      <Photo className="mx-6 mt-6 h-80 rounded-t-full" bg={`linear-gradient(180deg, ${blush}, #D9B99B)`}>
        <Profile className="absolute top-10 left-1/2 h-52 -translate-x-1/2 opacity-70" stroke="#F7F1EB" />
        <Bottles className="absolute inset-x-6 bottom-2" />
      </Photo>
      <div className="px-6 pt-7 text-center">
        <p className={`${serif} text-[36px] leading-[1.05]`}>
          Feel radiant in <span className="italic" style={{ color: taupe }}>your own</span> skin.
        </p>
        <span className="mt-6 block rounded-full py-3.5 text-[12px] tracking-[0.18em] text-white uppercase" style={{ background: taupe }}>
          Book Appointment
        </span>
      </div>
      <div className="mt-7 grid grid-cols-2 gap-3 px-6 pb-8">
        {services.map(({ i: I, t }) => (
          <div key={t} className="rounded-2xl bg-white p-4">
            <I className="size-5" style={{ color: taupe }} strokeWidth={1.5} />
            <p className={`${serif} mt-3 text-[15px] leading-tight`}>{t}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
