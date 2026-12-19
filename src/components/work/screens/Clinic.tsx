import {
  Activity,
  Baby,
  CalendarCheck,
  Clock,
  HeartPulse,
  MapPin,
  Menu,
  Microscope,
  Phone,
  Plus,
  ShieldCheck,
  Stethoscope,
  Syringe,
  User,
} from 'lucide-react'
import { Photo } from './art'

const blue = '#2563EB'
const deep = '#0F172A'
const sky = '#E0F2FE'

function Logo({ light }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <span className="flex size-10 items-center justify-center rounded-xl" style={{ background: blue }}>
        <Plus className="size-6 text-white" strokeWidth={3} />
      </span>
      <span className="font-display text-[20px] font-bold" style={{ color: light ? '#fff' : deep }}>
        Medi<span style={{ color: blue }}>Care</span>
        <span className="ml-1.5 text-[13px] font-medium text-slate-500">Clinic</span>
      </span>
    </span>
  )
}

const services = [
  { i: Stethoscope, t: 'General Medicine', d: 'Consultations for everyday health concerns.' },
  { i: Baby, t: 'Paediatrics', d: 'Care for infants, children and adolescents.' },
  { i: HeartPulse, t: 'Preventive Check-ups', d: 'Routine health check-up packages.' },
  { i: Microscope, t: 'Diagnostics', d: 'Sample collection and lab coordination.' },
  { i: Activity, t: 'Physiotherapy', d: 'Rehabilitation and pain management.' },
  { i: Syringe, t: 'Vaccinations', d: 'Vaccination schedules for all ages.' },
]

export function ClinicDesktop() {
  return (
    <div className="bg-white font-sans text-slate-600">
      <div className="flex items-center justify-between px-14 py-2.5 text-[12px] text-white" style={{ background: deep }}>
        <span className="flex items-center gap-2"><Clock className="size-3.5" /> Mon – Sat · 9:00 am – 8:00 pm</span>
        <span className="flex items-center gap-2"><Phone className="size-3.5" /> Appointments by phone or online</span>
      </div>
      <div className="flex items-center justify-between border-b border-slate-100 px-14 py-5">
        <Logo />
        <div className="flex gap-8 text-[15px] font-medium">
          <span style={{ color: blue }}>Home</span>
          <span>Services</span>
          <span>Doctors</span>
          <span>About</span>
          <span>Contact</span>
        </div>
        <span className="flex items-center gap-2 rounded-full px-6 py-3 text-[14px] font-semibold text-white" style={{ background: blue }}>
          <CalendarCheck className="size-4" /> Book Appointment
        </span>
      </div>
      {/* Hero */}
      <div className="grid grid-cols-[1.1fr_1fr] items-center gap-12 px-14 py-16" style={{ background: `linear-gradient(180deg, ${sky} 0%, #FFFFFF 100%)` }}>
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[13px] font-semibold shadow-sm" style={{ color: blue }}>
            <ShieldCheck className="size-4" /> Family healthcare, close to home
          </span>
          <p className="mt-6 font-display text-[54px] leading-[1.08] font-bold tracking-tight" style={{ color: deep }}>
            Caring for your health, <span style={{ color: blue }}>every step</span> of the way.
          </p>
          <p className="mt-5 max-w-[460px] text-[18px] leading-relaxed">
            Experienced doctors, clear guidance and convenient appointments for you and your family.
          </p>
          <div className="mt-8 flex gap-3">
            <span className="rounded-full px-7 py-4 text-[15px] font-semibold text-white shadow-lg" style={{ background: blue }}>Book Appointment</span>
            <span className="rounded-full border-2 border-slate-200 bg-white px-7 py-4 text-[15px] font-semibold" style={{ color: deep }}>Our Services</span>
          </div>
        </div>
        <div className="relative h-[420px]">
          <Photo className="absolute inset-0 rounded-[32px]" bg="linear-gradient(160deg,#BFDBFE 0%,#60A5FA 60%,#2563EB 100%)">
            <div className="absolute right-10 bottom-0 h-[86%] w-[60%] rounded-t-[140px] bg-white/25" />
            <Stethoscope className="absolute top-1/2 right-[22%] size-40 -translate-y-1/2 text-white/85" strokeWidth={1.1} />
            <Plus className="absolute top-10 left-10 size-14 text-white/40" strokeWidth={3} />
          </Photo>
          <div className="absolute bottom-8 -left-8 w-64 rounded-2xl bg-white p-5 shadow-2xl">
            <p className="flex items-center gap-2 text-[13px] font-semibold" style={{ color: blue }}><Clock className="size-4" /> Clinic timings</p>
            <div className="mt-3 space-y-1.5 text-[13px]">
              <p className="flex justify-between"><span>Mon – Sat</span><span className="font-semibold" style={{ color: deep }}>9 am – 8 pm</span></p>
              <p className="flex justify-between"><span>Sunday</span><span className="font-semibold" style={{ color: deep }}>10 am – 1 pm</span></p>
            </div>
          </div>
        </div>
      </div>
      {/* Info strip */}
      <div className="-mt-2 grid grid-cols-3 gap-5 px-14">
        {[
          { i: Clock, t: 'Open six days a week', d: 'Morning and evening consultations' },
          { i: MapPin, t: 'Easy to reach', d: 'Greater Noida, Uttar Pradesh' },
          { i: CalendarCheck, t: 'Simple appointments', d: 'Request online or call the clinic' },
        ].map(({ i: I, t, d }, idx) => (
          <div key={t} className="flex items-center gap-4 rounded-2xl border border-slate-100 p-6 shadow-sm" style={idx === 2 ? { background: blue, color: 'white' } : { background: 'white' }}>
            <span className="flex size-12 items-center justify-center rounded-xl" style={{ background: idx === 2 ? 'rgba(255,255,255,0.2)' : sky }}>
              <I className="size-6" style={{ color: idx === 2 ? 'white' : blue }} />
            </span>
            <div>
              <p className="text-[16px] font-bold" style={idx === 2 ? {} : { color: deep }}>{t}</p>
              <p className={`text-[13px] ${idx === 2 ? 'text-white/80' : ''}`}>{d}</p>
            </div>
          </div>
        ))}
      </div>
      {/* Services */}
      <div className="px-14 py-20">
        <div className="text-center">
          <p className="text-[13px] font-bold tracking-[0.2em]" style={{ color: blue }}>OUR SERVICES</p>
          <p className="mt-3 font-display text-[40px] font-bold tracking-tight" style={{ color: deep }}>Comprehensive care under one roof</p>
        </div>
        <div className="mt-12 grid grid-cols-3 gap-5">
          {services.map(({ i: I, t, d }) => (
            <div key={t} className="flex gap-5 rounded-2xl border border-slate-100 bg-white p-7 shadow-sm">
              <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl" style={{ background: sky }}>
                <I className="size-7" style={{ color: blue }} />
              </span>
              <div>
                <p className="text-[18px] font-bold" style={{ color: deep }}>{t}</p>
                <p className="mt-1.5 text-[14px] leading-relaxed">{d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Doctors */}
      <div className="px-14 py-20" style={{ background: '#F8FAFC' }}>
        <p className="font-display text-[40px] font-bold tracking-tight" style={{ color: deep }}>Meet our doctors</p>
        <div className="mt-10 grid grid-cols-3 gap-6">
          {['General Physician', 'Paediatrician', 'Physiotherapist'].map((r, i) => (
            <div key={r} className="overflow-hidden rounded-3xl bg-white shadow-sm">
              <Photo className="flex h-56 items-end justify-center" bg={['linear-gradient(160deg,#DBEAFE,#93C5FD)', 'linear-gradient(160deg,#E0F2FE,#7DD3FC)', 'linear-gradient(160deg,#EDE9FE,#A5B4FC)'][i]}>
                <User className="size-40 translate-y-6 text-white" strokeWidth={1} />
              </Photo>
              <div className="p-6">
                <span className="block h-3.5 w-36 rounded-full bg-slate-200" />
                <p className="mt-3 text-[14px] font-semibold" style={{ color: blue }}>{r}</p>
                <p className="mt-1 text-[13px]">Consultation by appointment</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Appointment */}
      <div className="grid grid-cols-2 gap-10 px-14 py-20">
        <div className="rounded-3xl p-10 text-white" style={{ background: `linear-gradient(140deg, ${blue}, #1E40AF)` }}>
          <p className="font-display text-[34px] font-bold">Request an appointment</p>
          <p className="mt-2 text-[15px] text-white/75">We&apos;ll call to confirm your preferred time.</p>
          <div className="mt-7 grid grid-cols-2 gap-3 text-[14px] text-white/70">
            {['Patient name', 'Phone number', 'Preferred date', 'Department'].map((f) => (
              <span key={f} className="rounded-xl bg-white/15 px-4 py-3.5">{f}</span>
            ))}
          </div>
          <span className="mt-4 block rounded-xl bg-white py-4 text-center text-[15px] font-bold" style={{ color: blue }}>Submit Request</span>
        </div>
        <div className="relative overflow-hidden rounded-3xl border border-slate-100" style={{ background: sky }}>
          <svg viewBox="0 0 400 300" preserveAspectRatio="none" className="absolute inset-0 size-full">
            <path d="M-10 200 C 100 170, 180 240, 410 150" stroke="white" strokeWidth="22" fill="none" />
            <path d="M120 -10 L 170 310" stroke="white" strokeWidth="14" fill="none" />
            <path d="M300 -10 L 260 310" stroke="white" strokeWidth="10" fill="none" />
          </svg>
          <span className="absolute top-[42%] left-[44%] flex size-14 items-center justify-center rounded-full text-white shadow-xl" style={{ background: blue }}>
            <MapPin className="size-7" />
          </span>
          <div className="absolute inset-x-6 bottom-6 rounded-2xl bg-white p-5 shadow-lg">
            <p className="text-[16px] font-bold" style={{ color: deep }}>MediCare Clinic</p>
            <p className="mt-1 text-[13px]">Greater Noida, Uttar Pradesh · Get directions</p>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between px-14 py-8 text-[13px] text-slate-400" style={{ background: deep }}>
        <Logo light />
        <span>Services · Doctors · Appointments · Contact</span>
      </div>
    </div>
  )
}

export function ClinicMobile() {
  return (
    <div className="min-h-[844px] bg-white font-sans text-slate-600">
      <div className="flex items-center justify-between px-5 pt-12 pb-4">
        <Logo />
        <Menu className="size-6" style={{ color: deep }} />
      </div>
      <div className="px-5 pt-4 pb-6" style={{ background: `linear-gradient(180deg, ${sky}, #fff)` }}>
        <p className="font-display text-[32px] leading-[1.1] font-bold" style={{ color: deep }}>
          Caring for your health, <span style={{ color: blue }}>every step</span> of the way.
        </p>
        <p className="mt-3 text-[15px]">Convenient appointments for you and your family.</p>
        <span className="mt-6 block rounded-full py-4 text-center text-[15px] font-semibold text-white" style={{ background: blue }}>Book Appointment</span>
      </div>
      <div className="mx-5 rounded-2xl border border-slate-100 p-5 shadow-sm">
        <p className="flex items-center gap-2 text-[14px] font-semibold" style={{ color: blue }}><Clock className="size-4" /> Clinic timings</p>
        <p className="mt-3 flex justify-between text-[14px]"><span>Mon – Sat</span><span className="font-semibold" style={{ color: deep }}>9 am – 8 pm</span></p>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3 px-5 pb-8">
        {services.slice(0, 4).map(({ i: I, t }) => (
          <div key={t} className="rounded-2xl p-4" style={{ background: sky }}>
            <I className="size-6" style={{ color: blue }} />
            <p className="mt-3 text-[14px] font-bold" style={{ color: deep }}>{t}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
