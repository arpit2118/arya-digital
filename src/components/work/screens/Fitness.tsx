import { ArrowUpRight, Check, Clock, Dumbbell, Flame, HeartPulse, Menu, User, Zap } from 'lucide-react'
import { Athlete, Barbell, Photo } from './art'

const orange = '#F97316'
const ink = '#0C0C10'
const heading = 'font-display font-extrabold italic uppercase tracking-tight'

function Logo() {
  return (
    <span className={`flex items-center gap-2 text-[22px] text-white ${heading}`}>
      <span className="flex size-8 -skew-x-12 items-center justify-center" style={{ background: orange }}>
        <Zap className="size-4 skew-x-12 text-black" fill="black" />
      </span>
      Iron<span style={{ color: orange }}>core</span>
    </span>
  )
}

const programs = [
  { n: '01', t: 'Strength Training', d: 'Progressive programmes built around compound lifts.', icon: Dumbbell },
  { n: '02', t: 'HIIT & Conditioning', d: 'High-energy group sessions for stamina and endurance.', icon: Flame },
  { n: '03', t: 'Personal Training', d: 'One-on-one coaching tailored to your goals.', icon: HeartPulse },
]

export function FitnessDesktop() {
  return (
    <div className="font-sans text-white" style={{ background: ink }}>
      {/* Hero */}
      <div className="relative h-[760px] overflow-hidden">
        <Photo className="absolute inset-0" bg="linear-gradient(120deg,#0C0C10 0%,#1a1210 45%,#3a1a0a 100%)">
          <div className="absolute top-0 -right-20 h-full w-[520px] -skew-x-12" style={{ background: `linear-gradient(180deg, ${orange}, #9A3412)` }} />
          <div className="absolute top-0 right-[440px] h-full w-6 -skew-x-12 bg-white/10" />
          <Athlete className="absolute right-24 bottom-0 h-[560px]" />
        </Photo>
        <div className="relative flex items-center justify-between px-14 py-7">
          <Logo />
          <div className="flex gap-9 text-[13px] font-semibold tracking-widest text-white/70 uppercase">
            <span className="text-white">Programs</span>
            <span>Membership</span>
            <span>Trainers</span>
            <span>Gallery</span>
            <span>Contact</span>
          </div>
          <span className="-skew-x-12 px-6 py-3 text-[13px] font-extrabold text-black uppercase" style={{ background: orange }}>
            <span className="inline-block skew-x-12">Book a Trial</span>
          </span>
        </div>
        <div className="relative px-14 pt-14">
          <p className="flex items-center gap-3 text-[13px] font-bold tracking-[0.3em]" style={{ color: orange }}>
            <span className="h-0.5 w-10" style={{ background: orange }} /> STRENGTH · CONDITIONING · COMMUNITY
          </p>
          <p className={`mt-6 text-[96px] leading-[0.92] ${heading}`}>
            Train harder.
            <br />
            <span style={{ WebkitTextStroke: '2px white', color: 'transparent' }}>Become</span>{' '}
            <span style={{ color: orange }}>unstoppable.</span>
          </p>
          <p className="mt-7 max-w-[440px] text-[17px] leading-relaxed text-white/65">
            Modern equipment, expert coaching and programmes designed to push you further — every single session.
          </p>
          <div className="mt-9 flex gap-4">
            <span className="flex -skew-x-12 items-center gap-2 px-8 py-4 text-[15px] font-extrabold text-black uppercase" style={{ background: orange }}>
              <span className="skew-x-12">Join Now</span>
            </span>
            <span className="-skew-x-12 border-2 border-white/80 px-8 py-4 text-[15px] font-extrabold uppercase">
              <span className="inline-block skew-x-12">View Programs</span>
            </span>
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 flex gap-12 border-t border-white/10 bg-black/40 px-14 py-6 backdrop-blur">
          {['Modern equipment', 'Certified trainers', 'Flexible timings'].map((t) => (
            <span key={t} className="flex items-center gap-2 text-[14px] font-semibold text-white/80">
              <Check className="size-4" style={{ color: orange }} strokeWidth={3} /> {t}
            </span>
          ))}
        </div>
      </div>
      {/* Programs */}
      <div className="px-14 py-20">
        <p className={`text-[52px] leading-none ${heading}`}>
          Training <span style={{ color: orange }}>programs</span>
        </p>
        <div className="mt-10 grid grid-cols-3 gap-5">
          {programs.map(({ n, t, d, icon: Icon }, i) => (
            <div key={n} className="group relative overflow-hidden border border-white/10 bg-[#141418]">
              <Photo className="h-52" bg={['linear-gradient(140deg,#27272A,#18181B)', 'linear-gradient(140deg,#3a1a0a,#18181B)', 'linear-gradient(140deg,#27272A,#0C0C10)'][i]}>
                {i === 0 ? (
                  <Barbell className="absolute inset-x-8 top-1/2 -translate-y-1/2" />
                ) : (
                  <Icon className="absolute top-1/2 left-1/2 size-24 -translate-x-1/2 -translate-y-1/2" style={{ color: i === 1 ? orange : '#52525B' }} strokeWidth={1.4} />
                )}
                <span className={`absolute top-4 left-5 text-[40px] text-white/15 ${heading}`}>{n}</span>
              </Photo>
              <div className="p-6">
                <p className={`text-[22px] ${heading}`}>{t}</p>
                <p className="mt-2 text-[14px] text-white/55">{d}</p>
                <p className="mt-5 flex items-center gap-1 text-[13px] font-bold tracking-wider uppercase" style={{ color: orange }}>
                  Learn more <ArrowUpRight className="size-4" />
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Membership */}
      <div className="bg-[#111114] px-14 py-20">
        <div className="text-center">
          <p className={`text-[52px] leading-none ${heading}`}>
            Choose your <span style={{ color: orange }}>plan</span>
          </p>
          <p className="mt-4 text-[15px] text-white/55">Flexible memberships for every routine. Ask us for current pricing.</p>
        </div>
        <div className="mt-12 grid grid-cols-3 gap-6">
          {['Basic', 'Pro', 'Elite'].map((p, i) => (
            <div key={p} className={`relative p-8 ${i === 1 ? 'scale-[1.04] text-black' : 'border border-white/10 bg-[#18181B]'}`} style={i === 1 ? { background: orange } : {}}>
              {i === 1 && <span className="absolute -top-3 left-8 bg-black px-3 py-1 text-[11px] font-bold tracking-widest text-white uppercase">Recommended</span>}
              <p className={`text-[30px] ${heading}`}>{p}</p>
              <ul className="mt-6 space-y-3 text-[14px]">
                {['Gym floor access', 'Locker facility', i > 0 ? 'Group classes' : 'Fitness assessment', i > 1 ? 'Personal trainer sessions' : 'Diet guidance'].map((f) => (
                  <li key={f} className="flex items-center gap-2.5">
                    <Check className="size-4" strokeWidth={3} style={{ color: i === 1 ? 'black' : orange }} /> {f}
                  </li>
                ))}
              </ul>
              <span className={`mt-8 block py-3.5 text-center text-[14px] font-extrabold uppercase ${i === 1 ? 'bg-black text-white' : 'border border-white/30'}`}>
                Get Plan Details
              </span>
            </div>
          ))}
        </div>
      </div>
      {/* Trainers + gallery */}
      <div className="px-14 py-20">
        <p className={`text-[52px] leading-none ${heading}`}>
          Meet the <span style={{ color: orange }}>coaches</span>
        </p>
        <div className="mt-10 grid grid-cols-4 gap-5">
          {['Strength Coach', 'HIIT Coach', 'Yoga & Mobility', 'Nutrition Coach'].map((r, i) => (
            <div key={r} className="border border-white/10 bg-[#141418]">
              <Photo className="flex h-56 items-end justify-center" bg={i % 2 ? 'linear-gradient(180deg,#27272A,#0C0C10)' : 'linear-gradient(180deg,#3a1a0a,#0C0C10)'}>
                <User className="size-40 translate-y-6 text-white/20" strokeWidth={1} />
              </Photo>
              <div className="p-5">
                <span className="block h-3 w-28 bg-white/20" />
                <p className="mt-3 text-[13px] font-bold tracking-wider uppercase" style={{ color: orange }}>{r}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-14 grid grid-cols-6 grid-rows-2 gap-3" style={{ height: 300 }}>
          {/* 6-col grid: 2x2 + (1,1,2) on row one + (1,1,2) on row two */}
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <Photo
              key={i}
              className={i === 0 ? 'col-span-2 row-span-2' : i === 3 || i === 6 ? 'col-span-2' : 'col-span-1'}
              bg={[
                'linear-gradient(140deg,#3a1a0a,#0C0C10)',
                'linear-gradient(140deg,#27272A,#18181B)',
                `linear-gradient(140deg,${orange},#7C2D12)`,
                'linear-gradient(140deg,#18181B,#3F3F46)',
                'linear-gradient(140deg,#27272A,#3a1a0a)',
                'linear-gradient(140deg,#3F3F46,#0C0C10)',
                'linear-gradient(140deg,#7C2D12,#18181B)',
              ][i]}
            >
              {i === 0 && <Barbell className="absolute inset-x-6 top-1/2 -translate-y-1/2" color="#FAFAFA" />}
              {i === 2 && <Dumbbell className="absolute top-1/2 left-1/2 size-14 -translate-x-1/2 -translate-y-1/2 text-black/60" />}
              {i === 6 && <Barbell className="absolute inset-x-10 top-1/2 -translate-y-1/2" />}
            </Photo>
          ))}
        </div>
      </div>
      {/* CTA */}
      <div className="flex items-center justify-between px-14 py-14 text-black" style={{ background: orange }}>
        <p className={`text-[44px] leading-none ${heading}`}>Ready to start?</p>
        <span className="bg-black px-9 py-4 text-[15px] font-extrabold tracking-wider text-white uppercase">Enquire about membership</span>
      </div>
      <div className="flex items-center justify-between px-14 py-8 text-[13px] text-white/50">
        <Logo />
        <span className="flex items-center gap-2"><Clock className="size-4" style={{ color: orange }} /> Open early till late</span>
      </div>
    </div>
  )
}

export function FitnessMobile() {
  return (
    <div className="min-h-[844px] font-sans text-white" style={{ background: ink }}>
      <div className="relative overflow-hidden px-5 pt-12 pb-10">
        <div className="absolute top-0 -right-24 h-full w-56 -skew-x-12 opacity-90" style={{ background: `linear-gradient(180deg, ${orange}, #7C2D12)` }} />
        <div className="relative flex items-center justify-between">
          <Logo />
          <Menu className="size-6" />
        </div>
        <p className={`relative mt-12 text-[48px] leading-[0.92] ${heading}`}>
          Train
          <br />
          harder.
          <br />
          <span style={{ color: orange }}>Be unstoppable.</span>
        </p>
        <p className="relative mt-4 max-w-[260px] text-[14px] text-white/65">Expert coaching and programmes that push you further.</p>
        <span className="relative mt-7 block py-4 text-center text-[15px] font-extrabold text-black uppercase" style={{ background: orange }}>
          Join Now
        </span>
      </div>
      <div className="space-y-3 px-5 pb-8">
        {programs.map(({ n, t, icon: Icon }) => (
          <div key={n} className="flex items-center gap-4 border border-white/10 bg-[#141418] p-4">
            <span className={`text-[26px] text-white/25 ${heading}`}>{n}</span>
            <p className={`flex-1 text-[17px] ${heading}`}>{t}</p>
            <Icon className="size-5" style={{ color: orange }} />
          </div>
        ))}
      </div>
    </div>
  )
}
