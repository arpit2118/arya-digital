import {
  ArrowRight,
  Atom,
  BookOpen,
  Calculator,
  CheckCircle2,
  ClipboardCheck,
  FlaskConical,
  GraduationCap,
  Menu,
  MessageCircle,
  NotebookPen,
  Phone,
  Stethoscope,
  User,
  Users,
} from 'lucide-react'
import { Photo } from './art'

const navy = '#14163A'
const amber = '#FBBF24'

function Logo({ light = true }: { light?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="flex size-9 items-center justify-center rounded-lg" style={{ background: amber }}>
        <BookOpen className="size-5" style={{ color: navy }} strokeWidth={2.4} />
      </span>
      <div className="leading-none">
        <p className={`font-display text-[19px] font-extrabold ${light ? 'text-white' : ''}`} style={light ? {} : { color: navy }}>
          BrightPath
        </p>
        <p className="mt-0.5 text-[9px] font-semibold tracking-[0.3em]" style={{ color: amber }}>
          ACADEMY
        </p>
      </div>
    </div>
  )
}

const courses = [
  { icon: Atom, t: 'JEE Main & Advanced', d: 'Engineering entrance preparation with concept-first teaching.', tag: 'Class 11 · 12 · Droppers' },
  { icon: Stethoscope, t: 'NEET Preparation', d: 'Biology, Physics and Chemistry with regular practice tests.', tag: 'Class 11 · 12 · Droppers' },
  { icon: Calculator, t: 'Foundation Course', d: 'Strong fundamentals in Maths and Science for early learners.', tag: 'Class 8 · 9 · 10' },
  { icon: NotebookPen, t: 'Board Exam Prep', d: 'Structured revision and answer-writing practice for boards.', tag: 'Class 10 · 12' },
]

export function AcademyDesktop() {
  return (
    <div className="bg-[#F8FAFC] font-sans text-[#334155]">
      <div className="py-2 text-center text-[12px] font-medium" style={{ background: amber, color: navy }}>
        New batches starting soon — book a free counselling session today
      </div>
      {/* Hero */}
      <div className="relative overflow-hidden" style={{ background: `linear-gradient(135deg, ${navy} 0%, #1E2260 100%)` }}>
        <div className="absolute -top-24 right-40 size-80 rounded-full opacity-20 blur-3xl" style={{ background: amber }} />
        <div className="relative flex items-center justify-between px-14 py-6">
          <Logo />
          <div className="flex items-center gap-8 text-[14px] text-white/75">
            <span className="text-white">Home</span>
            <span>Courses</span>
            <span>Faculty</span>
            <span>About</span>
            <span>Contact</span>
          </div>
          <span className="rounded-lg px-5 py-2.5 text-[13px] font-bold" style={{ background: amber, color: navy }}>
            Enquire Now
          </span>
        </div>
        <div className="relative grid grid-cols-[1.1fr_1fr] items-center gap-12 px-14 pt-10 pb-20">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[12px] font-semibold text-white/90">
              <span className="size-2 rounded-full" style={{ background: amber }} /> Admissions open
            </span>
            <p className="mt-6 font-display text-[56px] leading-[1.05] font-extrabold tracking-tight text-white">
              Your path to <span style={{ color: amber }}>confident</span> results starts here.
            </p>
            <p className="mt-5 max-w-[470px] text-[17px] leading-relaxed text-white/70">
              Expert guidance, structured study plans and personal attention to help every student learn with
              clarity and confidence.
            </p>
            <div className="mt-8 flex gap-3">
              <span className="flex items-center gap-2 rounded-lg px-6 py-3.5 text-[14px] font-bold" style={{ background: amber, color: navy }}>
                Explore Courses <ArrowRight className="size-4" />
              </span>
              <span className="rounded-lg border border-white/25 px-6 py-3.5 text-[14px] font-semibold text-white">
                Book Free Counselling
              </span>
            </div>
            <div className="mt-10 flex gap-8 text-[13px] text-white/75">
              {['Small batch sizes', 'Doubt-solving sessions', 'Weekly progress tests'].map((t) => (
                <span key={t} className="flex items-center gap-2">
                  <CheckCircle2 className="size-4" style={{ color: amber }} /> {t}
                </span>
              ))}
            </div>
          </div>
          <div className="relative h-[400px]">
            <Photo
              className="absolute inset-0 rounded-[28px]"
              bg="linear-gradient(160deg,#3B3F8F 0%,#22265E 55%,#171A45 100%)"
            >
              <div className="absolute right-10 bottom-0 flex items-end gap-3">
                {[150, 200, 170, 230, 120].map((h, i) => (
                  <div
                    key={i}
                    className="w-12 rounded-t-md"
                    style={{ height: h, background: ['#FBBF24', '#F8FAFC', '#93C5FD', '#FDE68A', '#C7D2FE'][i], opacity: 0.85 }}
                  />
                ))}
              </div>
              <GraduationCap className="absolute top-12 left-12 size-36 text-white/15" strokeWidth={1.2} />
            </Photo>
            <div className="absolute top-10 -left-8 w-56 rounded-2xl bg-white p-4 shadow-2xl">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl bg-amber-100">
                  <Users className="size-5 text-amber-600" />
                </span>
                <div>
                  <p className="text-[13px] font-bold" style={{ color: navy }}>Live doubt sessions</p>
                  <p className="text-[11px] text-slate-500">Every weekday evening</p>
                </div>
              </div>
            </div>
            <div className="absolute -right-6 bottom-10 w-60 rounded-2xl bg-white p-4 shadow-2xl">
              <p className="text-[12px] font-semibold text-slate-500">This week</p>
              <p className="mt-1 text-[14px] font-bold" style={{ color: navy }}>Chapter test · Physics</p>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full w-2/3 rounded-full" style={{ background: amber }} />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Courses */}
      <div className="px-14 py-20">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[12px] font-bold tracking-[0.2em] text-amber-600">OUR COURSES</p>
            <p className="mt-3 font-display text-[38px] font-extrabold tracking-tight" style={{ color: navy }}>
              Courses designed for every goal
            </p>
          </div>
          <span className="flex items-center gap-2 text-[14px] font-semibold" style={{ color: navy }}>
            View all courses <ArrowRight className="size-4" />
          </span>
        </div>
        <div className="mt-10 grid grid-cols-4 gap-5">
          {courses.map(({ icon: Icon, t, d, tag }, i) => (
            <div key={t} className={`rounded-2xl border bg-white p-6 ${i === 0 ? 'border-amber-300 shadow-xl' : 'border-slate-200'}`}>
              <span className="flex size-12 items-center justify-center rounded-xl" style={{ background: i === 0 ? amber : '#EEF2FF' }}>
                <Icon className="size-6" style={{ color: navy }} />
              </span>
              <p className="mt-5 font-display text-[18px] font-bold" style={{ color: navy }}>{t}</p>
              <p className="mt-2 text-[13px] leading-relaxed text-slate-500">{d}</p>
              <p className="mt-4 inline-block rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold text-slate-600">{tag}</p>
              <p className="mt-5 flex items-center gap-1.5 text-[13px] font-bold" style={{ color: navy }}>
                View details <ArrowRight className="size-3.5" />
              </p>
            </div>
          ))}
        </div>
      </div>
      {/* Faculty */}
      <div className="bg-white px-14 py-20">
        <div className="text-center">
          <p className="text-[12px] font-bold tracking-[0.2em] text-amber-600">OUR FACULTY</p>
          <p className="mt-3 font-display text-[38px] font-extrabold tracking-tight" style={{ color: navy }}>
            Learn from experienced mentors
          </p>
        </div>
        <div className="mt-10 grid grid-cols-4 gap-6">
          {[
            { s: 'Physics', icon: Atom },
            { s: 'Chemistry', icon: FlaskConical },
            { s: 'Mathematics', icon: Calculator },
            { s: 'Biology', icon: Stethoscope },
          ].map(({ s, icon: Icon }, i) => (
            <div key={s} className="overflow-hidden rounded-2xl border border-slate-200">
              <Photo
                className="flex h-48 items-end justify-center"
                bg={['linear-gradient(160deg,#C7D2FE,#818CF8)', 'linear-gradient(160deg,#FDE68A,#F59E0B)', 'linear-gradient(160deg,#BAE6FD,#38BDF8)', 'linear-gradient(160deg,#BBF7D0,#34D399)'][i]}
              >
                <User className="size-32 translate-y-4 text-white/70" strokeWidth={1.2} />
              </Photo>
              <div className="p-5">
                <span className="block h-3 w-32 rounded-full bg-slate-200" />
                <p className="mt-3 flex items-center gap-2 text-[13px] font-semibold" style={{ color: navy }}>
                  <Icon className="size-4 text-amber-500" /> {s} Faculty
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* About + enquiry */}
      <div className="grid grid-cols-2 gap-12 px-14 py-20">
        <div>
          <p className="text-[12px] font-bold tracking-[0.2em] text-amber-600">ABOUT THE INSTITUTE</p>
          <p className="mt-3 font-display text-[36px] leading-tight font-extrabold tracking-tight" style={{ color: navy }}>
            Personal attention. Structured learning.
          </p>
          <p className="mt-4 text-[15px] leading-relaxed text-slate-500">
            We believe every student can perform with the right guidance. Our approach combines clear concepts,
            consistent practice and regular feedback.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4">
            {[
              { i: ClipboardCheck, t: 'Regular assessments' },
              { i: Users, t: 'Small batches' },
              { i: BookOpen, t: 'Curated study material' },
              { i: MessageCircle, t: 'Parent updates' },
            ].map(({ i: I, t }) => (
              <div key={t} className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-sm">
                <I className="size-5 text-amber-500" />
                <span className="text-[14px] font-semibold" style={{ color: navy }}>{t}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-3xl p-8 text-white shadow-2xl" style={{ background: navy }}>
          <p className="font-display text-[24px] font-bold">Admission Enquiry</p>
          <p className="mt-1 text-[13px] text-white/60">Share your details and our counsellor will call you back.</p>
          <div className="mt-6 grid grid-cols-2 gap-3">
            {['Student name', 'Phone number', 'Class', 'Course of interest'].map((f) => (
              <span key={f} className="rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-[13px] text-white/50">{f}</span>
            ))}
          </div>
          <span className="mt-4 block rounded-lg px-4 py-3.5 text-center text-[14px] font-bold" style={{ background: amber, color: navy }}>
            Submit Enquiry
          </span>
        </div>
      </div>
      {/* Footer */}
      <div className="flex items-center justify-between px-14 py-8 text-[13px] text-white/60" style={{ background: navy }}>
        <Logo />
        <span>Courses · Faculty · Admissions · Contact</span>
        <span className="flex items-center gap-2"><Phone className="size-4" style={{ color: amber }} /> Call for admissions</span>
      </div>
    </div>
  )
}

export function AcademyMobile() {
  return (
    <div className="min-h-[844px] bg-[#F8FAFC] font-sans">
      <div style={{ background: `linear-gradient(160deg, ${navy}, #1E2260)` }} className="px-5 pt-12 pb-8">
        <div className="flex items-center justify-between">
          <Logo />
          <Menu className="size-6 text-white" />
        </div>
        <span className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1 text-[11px] font-semibold text-white/90">
          <span className="size-1.5 rounded-full" style={{ background: amber }} /> Admissions open
        </span>
        <p className="mt-4 font-display text-[34px] leading-[1.08] font-extrabold text-white">
          Your path to <span style={{ color: amber }}>confident</span> results.
        </p>
        <p className="mt-3 text-[14px] leading-relaxed text-white/70">Expert guidance and structured study plans for every student.</p>
        <span className="mt-6 block rounded-lg py-3.5 text-center text-[14px] font-bold" style={{ background: amber, color: navy }}>
          Explore Courses
        </span>
      </div>
      <div className="space-y-3 px-5 py-6">
        <p className="font-display text-[20px] font-extrabold" style={{ color: navy }}>Our Courses</p>
        {courses.slice(0, 3).map(({ icon: Icon, t, tag }, i) => (
          <div key={t} className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4">
            <span className="flex size-11 items-center justify-center rounded-xl" style={{ background: i === 0 ? amber : '#EEF2FF' }}>
              <Icon className="size-5" style={{ color: navy }} />
            </span>
            <div>
              <p className="text-[15px] font-bold" style={{ color: navy }}>{t}</p>
              <p className="text-[12px] text-slate-500">{tag}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="flex gap-2 px-5 pb-8">
        <span className="flex-1 rounded-lg py-3 text-center text-[14px] font-bold text-white" style={{ background: navy }}>
          Enquire Now
        </span>
        <span className="flex size-12 items-center justify-center rounded-lg bg-emerald-500">
          <MessageCircle className="size-5 text-white" />
        </span>
      </div>
    </div>
  )
}
