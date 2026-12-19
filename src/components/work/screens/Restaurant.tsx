import { CalendarDays, Clock, MapPin, Menu, Phone, Users, Wine } from 'lucide-react'
import { Interior, Photo, Plate } from './art'

const forest = '#0F1F1A'
const cream = '#E7C79A'
const terracotta = '#C2683F'
const serif = 'font-serif'

function Wordmark({ size = 24 }: { size?: number }) {
  return (
    <span className={`${serif} italic`} style={{ color: cream, fontSize: size }}>
      The Urban Plate
    </span>
  )
}

const menu = [
  { n: 'Smoked Paneer Tikka', d: 'Charcoal-grilled cottage cheese, mint chutney', p: '₹ 340' },
  { n: 'Coastal Prawn Curry', d: 'Coconut, kokum, steamed rice', p: '₹ 520' },
  { n: 'Slow-cooked Dal Makhani', d: 'Black lentils, cream, butter naan', p: '₹ 360' },
  { n: 'Tandoori Broccoli', d: 'Yoghurt marinade, roasted garlic', p: '₹ 310' },
]

export function RestaurantDesktop() {
  return (
    <div className="font-sans text-[#F5EFE6]" style={{ background: forest }}>
      {/* Nav */}
      <div className="grid grid-cols-3 items-center border-b border-white/10 px-14 py-6 text-[13px] tracking-[0.2em] text-[#F5EFE6]/70 uppercase">
        <div className="flex gap-8">
          <span style={{ color: cream }}>Menu</span>
          <span>Our Story</span>
          <span>Gallery</span>
        </div>
        <div className="text-center normal-case tracking-normal">
          <Wordmark size={28} />
        </div>
        <div className="flex items-center justify-end gap-8">
          <span>Visit</span>
          <span className="border px-5 py-2.5 text-[12px]" style={{ borderColor: cream, color: cream }}>Reserve</span>
        </div>
      </div>
      {/* Hero */}
      <div className="relative grid grid-cols-2 items-center gap-10 overflow-hidden px-14 py-20">
        <div className="absolute top-1/2 -right-20 size-[640px] -translate-y-1/2 rounded-full opacity-25 blur-3xl" style={{ background: terracotta }} />
        <div className="relative">
          <p className="text-[12px] tracking-[0.35em]" style={{ color: cream }}>MODERN INDIAN KITCHEN</p>
          <p className={`${serif} mt-6 text-[78px] leading-[0.98]`}>
            Seasonal plates,
            <br />
            <span className="italic" style={{ color: cream }}>warm tables.</span>
          </p>
          <p className="mt-7 max-w-[430px] text-[17px] leading-relaxed text-[#F5EFE6]/65">
            Familiar flavours reimagined with seasonal ingredients, served in a setting made for long conversations.
          </p>
          <div className="mt-10 flex gap-4">
            <span className="px-8 py-4 text-[13px] font-semibold tracking-[0.2em] uppercase" style={{ background: cream, color: forest }}>
              Reserve a Table
            </span>
            <span className="border border-[#F5EFE6]/30 px-8 py-4 text-[13px] font-semibold tracking-[0.2em] uppercase">View Menu</span>
          </div>
        </div>
        <div className="relative flex h-[520px] items-center justify-center">
          <div className="absolute size-[470px] rounded-full border" style={{ borderColor: `${cream}40` }} />
          <Plate className="relative size-[420px] drop-shadow-2xl" />
          <div className="absolute bottom-6 left-0 bg-[#F5EFE6] px-5 py-4 text-[#0F1F1A] shadow-2xl">
            <p className={`${serif} text-[18px] italic`}>Open today</p>
            <p className="mt-1 flex items-center gap-2 text-[12px] text-[#0F1F1A]/70"><Clock className="size-3.5" /> Lunch &amp; Dinner</p>
          </div>
        </div>
      </div>
      {/* Story */}
      <div className="grid grid-cols-[1fr_1.1fr] items-center gap-14 bg-[#F5EFE6] px-14 py-20 text-[#0F1F1A]">
        <div className="grid h-[380px] grid-cols-2 gap-4">
          <Photo className="h-full" bg="#13241F">
            <Interior className="absolute inset-0 size-full" />
          </Photo>
          <div className="grid gap-4">
            <Photo className="flex items-center justify-center" bg="linear-gradient(150deg,#C2683F,#8C3B22)">
              <Plate className="size-36" variant={1} />
            </Photo>
            <Photo className="flex items-center justify-center" bg="linear-gradient(150deg,#1D3A32,#0F1F1A)">
              <Wine className="size-14" style={{ color: cream }} strokeWidth={1.2} />
            </Photo>
          </div>
        </div>
        <div>
          <p className="text-[12px] tracking-[0.35em]" style={{ color: terracotta }}>OUR STORY</p>
          <p className={`${serif} mt-4 text-[48px] leading-[1.05]`}>
            A kitchen rooted in <span className="italic" style={{ color: terracotta }}>memory</span>.
          </p>
          <p className="mt-6 text-[16px] leading-relaxed text-[#0F1F1A]/70">
            Recipes inspired by home kitchens, refined with modern technique. Every plate is built around fresh,
            seasonal produce and a respect for regional flavours.
          </p>
          <p className={`${serif} mt-8 text-[22px] italic`} style={{ color: terracotta }}>— The Urban Plate kitchen</p>
        </div>
      </div>
      {/* Menu */}
      <div className="px-14 py-20">
        <div className="text-center">
          <p className="text-[12px] tracking-[0.35em]" style={{ color: cream }}>THE MENU</p>
          <p className={`${serif} mt-4 text-[52px]`}>Something for every table</p>
          <div className="mt-8 inline-flex gap-2 text-[13px] tracking-[0.15em] uppercase">
            {['Starters', 'Mains', 'Desserts', 'Drinks'].map((t, i) => (
              <span key={t} className="px-5 py-2.5" style={i === 1 ? { background: cream, color: forest } : { border: '1px solid rgba(245,239,230,0.2)' }}>
                {t}
              </span>
            ))}
          </div>
        </div>
        <div className="mx-auto mt-12 grid max-w-[980px] grid-cols-2 gap-x-14 gap-y-8">
          {menu.map((m) => (
            <div key={m.n}>
              <div className="flex items-baseline gap-3">
                <p className={`${serif} text-[22px]`}>{m.n}</p>
                <span className="flex-1 border-b border-dotted border-[#F5EFE6]/30" />
                <p className="text-[16px]" style={{ color: cream }}>{m.p}</p>
              </div>
              <p className="mt-1.5 text-[14px] text-[#F5EFE6]/55">{m.d}</p>
            </div>
          ))}
        </div>
      </div>
      {/* Gallery */}
      <div className="grid grid-cols-4 gap-3 px-14">
        {[0, 1, 2, 3].map((i) => (
          <Photo key={i} className="flex h-56 items-center justify-center" bg={['#1D3A32', '#3A2418', '#13241F', '#2E1B12'][i]}>
            {i === 1 || i === 3 ? <Plate className="size-44" variant={i} /> : <Interior className="absolute inset-0 size-full" />}
          </Photo>
        ))}
      </div>
      {/* Reservation */}
      <div className="grid grid-cols-[1.2fr_1fr] gap-12 px-14 py-20">
        <div className="bg-[#F5EFE6] p-10 text-[#0F1F1A]">
          <p className={`${serif} text-[38px]`}>Reserve your table</p>
          <p className="mt-2 text-[14px] text-[#0F1F1A]/60">Send a request and we&apos;ll confirm your booking by phone.</p>
          <div className="mt-7 grid grid-cols-3 gap-3 text-[13px] text-[#0F1F1A]/60">
            {[
              { i: CalendarDays, t: 'Date' },
              { i: Clock, t: 'Time' },
              { i: Users, t: 'Guests' },
            ].map(({ i: I, t }) => (
              <span key={t} className="flex items-center gap-2 border border-[#0F1F1A]/20 px-4 py-3.5"><I className="size-4" /> {t}</span>
            ))}
            <span className="col-span-3 border border-[#0F1F1A]/20 px-4 py-3.5">Name &amp; phone number</span>
          </div>
          <span className="mt-5 block py-4 text-center text-[13px] font-semibold tracking-[0.2em] text-[#F5EFE6] uppercase" style={{ background: forest }}>
            Request Reservation
          </span>
        </div>
        <div className="flex flex-col justify-center gap-6">
          <Wordmark size={34} />
          {[
            { i: MapPin, t: 'Greater Noida, Uttar Pradesh' },
            { i: Clock, t: 'Lunch 12 – 3:30 pm · Dinner 7 – 11 pm' },
            { i: Phone, t: 'Call for reservations' },
          ].map(({ i: I, t }) => (
            <p key={t} className="flex items-center gap-4 text-[16px] text-[#F5EFE6]/75">
              <I className="size-5" style={{ color: cream }} /> {t}
            </p>
          ))}
        </div>
      </div>
      <div className="border-t border-white/10 px-14 py-7 text-center text-[12px] tracking-[0.2em] text-[#F5EFE6]/40 uppercase">
        Menu · Our Story · Gallery · Visit
      </div>
    </div>
  )
}

export function RestaurantMobile() {
  return (
    <div className="min-h-[844px] font-sans text-[#F5EFE6]" style={{ background: forest }}>
      <div className="flex items-center justify-between px-5 pt-12">
        <Wordmark size={22} />
        <Menu className="size-6" style={{ color: cream }} />
      </div>
      <div className="relative mt-6 flex justify-center">
        <div className="absolute top-1/2 size-72 -translate-y-1/2 rounded-full opacity-30 blur-3xl" style={{ background: terracotta }} />
        <Plate className="relative size-64" />
      </div>
      <div className="px-5 pt-4 text-center">
        <p className="text-[10px] tracking-[0.35em]" style={{ color: cream }}>MODERN INDIAN KITCHEN</p>
        <p className={`${serif} mt-3 text-[38px] leading-[1.02]`}>
          Seasonal plates, <span className="italic" style={{ color: cream }}>warm tables.</span>
        </p>
        <span className="mt-6 block py-3.5 text-[12px] font-semibold tracking-[0.2em] uppercase" style={{ background: cream, color: forest }}>
          Reserve a Table
        </span>
      </div>
      <div className="mt-8 space-y-4 px-5">
        {menu.slice(0, 3).map((m) => (
          <div key={m.n} className="flex items-baseline gap-2">
            <p className={`${serif} text-[17px]`}>{m.n}</p>
            <span className="flex-1 border-b border-dotted border-[#F5EFE6]/30" />
            <p className="text-[13px]" style={{ color: cream }}>{m.p}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
