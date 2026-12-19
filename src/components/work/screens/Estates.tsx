import { ArrowRight, Bath, BedDouble, Building, Heart, Home, MapPin, Maximize2, Menu, Phone, Search } from 'lucide-react'
import { Photo, Skyline, Villa } from './art'

const onyx = '#121417'
const gold = '#C8A46A'
const stone = '#E7E5E4'
const wide = 'font-display font-light uppercase tracking-[0.28em]'

function Logo({ dark }: { dark?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <span className="flex size-9 rotate-45 items-center justify-center border" style={{ borderColor: gold }}>
        <span className="size-3 -rotate-45" style={{ background: gold }} />
      </span>
      <span className={`${wide} text-[16px] font-medium`} style={{ color: dark ? onyx : '#fff' }}>
        Prime<span style={{ color: gold }}> Estates</span>
      </span>
    </span>
  )
}

const listings = [
  { t: 'Contemporary 3 BHK Villa', l: 'Greater Noida West', b: '3 Beds', ba: '3 Baths', a: '2,100 sq ft', tag: 'For Sale' },
  { t: 'Garden-facing Apartment', l: 'Noida Extension', b: '2 Beds', ba: '2 Baths', a: '1,250 sq ft', tag: 'For Sale' },
  { t: 'Premium Penthouse', l: 'Sector 150, Noida', b: '4 Beds', ba: '4 Baths', a: '3,400 sq ft', tag: 'New Listing' },
]

function Listing({ l, i }: { l: (typeof listings)[number]; i: number }) {
  return (
    <div className="overflow-hidden bg-white">
      <Photo className="h-56" bg={['linear-gradient(180deg,#9CA3AF,#E7E5E4)', 'linear-gradient(180deg,#A8A29E,#F5F5F4)', 'linear-gradient(180deg,#78716C,#D6D3D1)'][i]}>
        <Villa className="absolute inset-0 size-full" tone={i} />
        <span className="absolute top-4 left-4 px-3 py-1.5 text-[11px] font-semibold tracking-[0.15em] text-white uppercase" style={{ background: onyx }}>
          {l.tag}
        </span>
        <span className="absolute top-4 right-4 flex size-9 items-center justify-center rounded-full bg-white/90">
          <Heart className="size-4" style={{ color: onyx }} />
        </span>
      </Photo>
      <div className="p-6">
        <p className="text-[12px] font-semibold tracking-[0.15em] uppercase" style={{ color: gold }}>Price on request</p>
        <p className="mt-2 font-display text-[19px] font-semibold" style={{ color: onyx }}>{l.t}</p>
        <p className="mt-1 flex items-center gap-1.5 text-[13px] text-stone-500"><MapPin className="size-3.5" /> {l.l}</p>
        <div className="mt-5 flex justify-between border-t border-stone-200 pt-4 text-[13px] text-stone-600">
          <span className="flex items-center gap-1.5"><BedDouble className="size-4" style={{ color: gold }} /> {l.b}</span>
          <span className="flex items-center gap-1.5"><Bath className="size-4" style={{ color: gold }} /> {l.ba}</span>
          <span className="flex items-center gap-1.5"><Maximize2 className="size-4" style={{ color: gold }} /> {l.a}</span>
        </div>
      </div>
    </div>
  )
}

export function EstatesDesktop() {
  return (
    <div className="font-sans" style={{ background: onyx }}>
      {/* Hero */}
      <div className="relative h-[680px] overflow-hidden">
        <Photo className="absolute inset-0" bg="linear-gradient(180deg,#3B3326 0%,#6B5A3E 38%,#C8A46A 62%,#2A2D33 100%)">
          <div className="absolute top-24 right-48 size-28 rounded-full opacity-80 blur-[2px]" style={{ background: '#F3D9A4' }} />
          <Skyline className="absolute inset-x-0 bottom-0 h-[78%] w-full" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/70" />
        </Photo>
        <div className="relative flex items-center justify-between px-14 py-7">
          <Logo />
          <div className={`flex gap-9 text-[12px] text-white/75 ${wide}`}>
            <span className="text-white">Buy</span>
            <span>Rent</span>
            <span>Projects</span>
            <span>About</span>
            <span>Contact</span>
          </div>
          <span className={`border px-6 py-3 text-[11px] font-medium ${wide}`} style={{ borderColor: gold, color: gold }}>Enquire</span>
        </div>
        <div className="relative px-14 pt-24 text-white">
          <p className={`text-[12px] ${wide}`} style={{ color: gold }}>Residential · Commercial · Investment</p>
          <p className="mt-6 max-w-[760px] font-display text-[72px] leading-[1.02] font-light tracking-tight">
            Find a place that feels like <span className="font-semibold italic" style={{ color: gold }}>home.</span>
          </p>
          <p className="mt-5 max-w-[480px] text-[17px] text-white/70">
            Curated properties, honest guidance and a smooth journey from first visit to final paperwork.
          </p>
        </div>
        {/* Search */}
        <div className="absolute inset-x-14 bottom-12 grid grid-cols-[1fr_1fr_1fr_auto] bg-white shadow-2xl">
          {[
            { i: MapPin, l: 'Location', v: 'Greater Noida' },
            { i: Building, l: 'Property type', v: 'Apartment' },
            { i: Home, l: 'Bedrooms', v: '3 BHK' },
          ].map(({ i: I, l, v }) => (
            <div key={l} className="border-r border-stone-200 px-7 py-5">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-stone-400 uppercase">{l}</p>
              <p className="mt-1.5 flex items-center gap-2 text-[16px] font-medium" style={{ color: onyx }}>
                <I className="size-4" style={{ color: gold }} /> {v}
              </p>
            </div>
          ))}
          <span className="flex items-center gap-2 px-10 text-[13px] font-semibold tracking-[0.18em] uppercase" style={{ background: gold, color: onyx }}>
            <Search className="size-4" /> Search
          </span>
        </div>
      </div>
      {/* Listings */}
      <div className="px-14 py-20" style={{ background: stone }}>
        <div className="flex items-end justify-between">
          <div>
            <p className={`text-[12px] ${wide}`} style={{ color: '#9A7B45' }}>Featured properties</p>
            <p className="mt-3 font-display text-[44px] font-light tracking-tight" style={{ color: onyx }}>
              Handpicked homes <span className="font-semibold">for you</span>
            </p>
          </div>
          <span className="flex items-center gap-2 text-[13px] font-semibold tracking-[0.15em] uppercase" style={{ color: onyx }}>
            View all properties <ArrowRight className="size-4" />
          </span>
        </div>
        <div className="mt-10 grid grid-cols-3 gap-6">
          {listings.map((l, i) => (
            <Listing key={l.t} l={l} i={i} />
          ))}
        </div>
      </div>
      {/* About */}
      <div className="grid grid-cols-2 items-center gap-16 px-14 py-20 text-white">
        <Photo className="h-[400px]" bg="linear-gradient(180deg,#4B4338,#1C1E22)">
          <Villa className="absolute inset-x-0 bottom-0 h-[80%] w-full" tone={2} />
          <div className="absolute -right-0 bottom-8 w-56 p-5" style={{ background: gold, color: onyx }}>
            <p className={`text-[11px] font-medium ${wide}`}>Our promise</p>
            <p className="mt-2 font-display text-[18px] font-semibold">Transparent guidance at every step</p>
          </div>
        </Photo>
        <div>
          <p className={`text-[12px] ${wide}`} style={{ color: gold }}>About the agency</p>
          <p className="mt-4 font-display text-[44px] leading-[1.1] font-light tracking-tight">
            Local expertise, <span className="font-semibold italic" style={{ color: gold }}>personal</span> service.
          </p>
          <p className="mt-5 text-[16px] leading-relaxed text-white/65">
            We help families and investors find the right property with clear information, verified paperwork
            support and site visits arranged around your schedule.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4">
            {['Site visits on request', 'Documentation support', 'Home loan guidance', 'Resale & rentals'].map((t) => (
              <p key={t} className="flex items-center gap-3 border border-white/10 px-4 py-3.5 text-[14px]">
                <span className="size-1.5 rotate-45" style={{ background: gold }} /> {t}
              </p>
            ))}
          </div>
        </div>
      </div>
      {/* Enquiry */}
      <div className="mx-14 mb-20 grid grid-cols-[1fr_1.3fr] bg-white">
        <div className="p-10" style={{ background: gold, color: onyx }}>
          <p className="font-display text-[34px] leading-tight font-light">
            Looking for a <span className="font-semibold">property?</span>
          </p>
          <p className="mt-3 text-[15px] opacity-75">Tell us what you need and our team will get in touch.</p>
          <p className="mt-8 flex items-center gap-3 text-[15px] font-semibold"><Phone className="size-4" /> Speak to an advisor</p>
        </div>
        <div className="grid grid-cols-2 gap-3 p-10 text-[14px] text-stone-400">
          {['Full name', 'Phone number', 'Preferred location', 'Budget range'].map((f) => (
            <span key={f} className="border border-stone-200 px-4 py-3.5">{f}</span>
          ))}
          <span className="col-span-2 py-4 text-center text-[13px] font-semibold tracking-[0.18em] text-white uppercase" style={{ background: onyx }}>
            Send Enquiry
          </span>
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-white/10 px-14 py-8 text-[12px] tracking-[0.15em] text-white/40 uppercase">
        <Logo />
        <span>Buy · Rent · Projects · Contact</span>
      </div>
    </div>
  )
}

export function EstatesMobile() {
  return (
    <div className="min-h-[844px] font-sans" style={{ background: stone }}>
      <div className="relative h-[430px] overflow-hidden">
        <Photo className="absolute inset-0" bg="linear-gradient(180deg,#3B3326 0%,#6B5A3E 40%,#C8A46A 65%,#2A2D33 100%)">
          <Skyline className="absolute inset-x-0 bottom-0 h-[70%] w-full" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/60" />
        </Photo>
        <div className="relative flex items-center justify-between px-5 pt-12">
          <Logo />
          <Menu className="size-6 text-white" />
        </div>
        <p className="relative mt-14 px-5 font-display text-[36px] leading-[1.05] font-light text-white">
          Find a place that feels like <span className="font-semibold italic" style={{ color: gold }}>home.</span>
        </p>
        <div className="absolute inset-x-5 bottom-5 flex items-center justify-between bg-white px-4 py-3.5">
          <span className="flex items-center gap-2 text-[14px]" style={{ color: onyx }}><MapPin className="size-4" style={{ color: gold }} /> Greater Noida</span>
          <span className="flex size-9 items-center justify-center" style={{ background: gold }}><Search className="size-4" /></span>
        </div>
      </div>
      <div className="p-5">
        <Listing l={listings[0]} i={0} />
      </div>
    </div>
  )
}
