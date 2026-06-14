'use client'

import { useState } from 'react'
import Image from 'next/image'

/* ─── Register Modal ──────────────────────────────────────────────────────── */
function RegisterModal({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState<'form' | 'done'>('form')
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState({ name: '', email: '', phone: '', course: 'Python Cohort 1.0' })

  const set = (k: string, v: string) => setData(p => ({ ...p, [k]: v }))

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => { setLoading(false); setStep('done') }, 1600)
  }

  const inp =
    'w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50 text-sm text-ink placeholder:text-gray-400 focus:outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/15 transition-all duration-200'

  return (
    <div
      className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(10,10,10,0.55)', backdropFilter: 'blur(8px)' }}
      onClick={e => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className="modal-box relative bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden">

        {/* Green top bar */}
        <div className="h-1.5 bg-gradient-to-r from-primary to-primary-dark w-full" />

        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
          aria-label="Close"
        >
          <svg className="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="px-8 pb-8 pt-6">
          {step === 'form' ? (
            <>
              {/* Header */}
              <div className="mb-6">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary bg-primary-light px-3 py-1.5 rounded-full mb-3">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full pulse-glow inline-block" />
                  Cohort 1.0 — Coming Soon
                </span>
                <h2 className="text-2xl font-extrabold text-ink leading-tight">Register for your slot</h2>
                <p className="text-muted text-sm mt-1.5">Seats are limited. No payment required.</p>
              </div>

              <form onSubmit={submit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5">Full Name *</label>
                  <input type="text" required placeholder="e.g. Rahul Kumar" className={inp}
                    value={data.name} onChange={e => set('name', e.target.value)} />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5">Email Address *</label>
                  <input type="email" required placeholder="you@example.com" className={inp}
                    value={data.email} onChange={e => set('email', e.target.value)} />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5">Phone Number *</label>
                  <input type="tel" required placeholder="+91 98765 43210" className={inp}
                    value={data.phone} onChange={e => set('phone', e.target.value)} />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5">Course</label>
                  <select className={inp} value={data.course} onChange={e => set('course', e.target.value)}>
                    <option>Python Cohort 1.0</option>
                    <option>Data Science — Coming Soon</option>
                    <option>AI &amp; Automation — Coming Soon</option>
                    <option>Full Stack Dev — Coming Soon</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 mt-2 bg-ink hover:bg-gray-800 text-white font-bold rounded-2xl text-sm transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Securing your slot...
                    </>
                  ) : (
                    <>Confirm Registration <span className="ml-1">→</span></>
                  )}
                </button>
                <p className="text-center text-xs text-gray-400 pt-1">🔒 Your details are safe with us</p>
              </form>
            </>
          ) : (
            /* Success state */
            <div className="text-center py-8">
              <div className="w-20 h-20 bg-primary-light rounded-full flex items-center justify-center mx-auto mb-5">
                <svg className="w-10 h-10 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-extrabold text-ink mb-2">Slot Secured! 🎉</h3>
              <p className="text-muted text-sm leading-relaxed mb-1">
                Hey <strong className="text-ink">{data.name}</strong>, you&apos;re registered for<br />
                <strong className="text-ink">{data.course}</strong>.
              </p>
              <p className="text-muted text-sm mb-6">
                Check <strong className="text-ink">{data.email}</strong> for your confirmation.
              </p>
              <div className="bg-primary-light rounded-2xl px-5 py-4 text-sm font-semibold text-primary-dark mb-5">
                🚀 Cohort 1.0 starts soon
              </div>
              <button
                onClick={onClose}
                className="text-sm text-muted hover:text-ink transition-colors underline underline-offset-2"
              >
                Close
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

/* ─── Main Page ───────────────────────────────────────────────────────────── */
export default function Home() {
  const [showModal, setShowModal] = useState(false)

  const courses = [
    { emoji: '🐍', name: 'Python Cohort 1.0', status: 'Registering', active: true },
    { emoji: '📊', name: 'Data Science', status: 'Coming Soon', active: false },
    { emoji: '🤖', name: 'AI & Automation', status: 'Coming Soon', active: false },
    { emoji: '🌐', name: 'Full Stack Dev', status: 'Coming Soon', active: false },
  ]

  return (
    <>
      {showModal && <RegisterModal onClose={() => setShowModal(false)} />}

      <div className="min-h-screen bg-white flex flex-col font-sans antialiased relative overflow-hidden">

        {/* ── Background orb ── */}
        <div
          className="pointer-events-none absolute top-[-10%] right-[-5%] w-[55vw] h-[55vw] max-w-[700px] max-h-[700px] rounded-full opacity-60"
          style={{
            background: 'radial-gradient(circle at 60% 40%, #E6FFF6 0%, #b3f5de 40%, transparent 70%)',
          }}
        />
        <div
          className="pointer-events-none absolute bottom-[-15%] left-[-10%] w-[40vw] h-[40vw] max-w-[500px] max-h-[500px] rounded-full opacity-30"
          style={{
            background: 'radial-gradient(circle, #E6FFF6 0%, transparent 70%)',
          }}
        />

        {/* ── NAV ── */}
        <nav className="relative z-10 border-b border-gray-100/60">
          <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between h-16">
            {/* Logo */}
            <Image
              src="/brand/logo-primary.png"
              alt="Thrivd"
              width={120}
              height={38}
              className="h-8 w-auto"
              priority
            />

            {/* Center links */}
            <div className="hidden md:flex items-center gap-10 text-sm font-medium text-gray-500">
              <a href="#courses" className="hover:text-ink transition-colors">Courses</a>
              <a href="#about" className="hover:text-ink transition-colors">About</a>
              <a href="mailto:hello@thrivd.com" className="hover:text-ink transition-colors">Contact</a>
            </div>

            {/* CTA */}
            <button
              onClick={() => setShowModal(true)}
              className="hidden md:inline-flex items-center gap-2 bg-ink text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-gray-800 transition-all duration-200 shadow-sm"
            >
              Register for Slot
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
              </svg>
            </button>

            {/* Mobile hamburger */}
            <button
              onClick={() => setShowModal(true)}
              className="md:hidden bg-ink text-white text-xs font-semibold px-4 py-2 rounded-full"
            >
              Register
            </button>
          </div>
        </nav>

        {/* ── HERO ── */}
        <main className="relative z-10 flex-1">
          <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col lg:flex-row items-center gap-16 lg:gap-8 pt-12 pb-20 lg:min-h-[calc(100vh-65px)] lg:pb-0">

            {/* Left column */}
            <div className="flex-1 w-full lg:max-w-[560px]">

              {/* Eyebrow */}
              <div className="flex flex-wrap items-center gap-3 mb-8 slide-up-1">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary bg-primary-light px-3.5 py-1.5 rounded-full">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full pulse-glow inline-block" />
                  100% Job Support, Not 100% Job Ready
                </span>
                <span className="text-xs font-semibold text-muted bg-gray-100 px-3 py-1.5 rounded-full">
                  Coming Soon
                </span>
              </div>

              {/* Headline */}
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-ink leading-[1.05] tracking-tight mb-6 slide-up-2">
                Get Notified<br />
                <span className="text-primary">When We</span><br />
                Launch
              </h1>

              <p className="text-gray-500 text-lg leading-relaxed mb-10 max-w-md slide-up-3">
                India&apos;s most structured Python cohort. Live classes, real mentors, 100% job support — and a career to show for it.
              </p>

              {/* Email notify row */}
              <div className="slide-up-4 flex flex-col gap-4">
                <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-full p-1.5 shadow-sm w-full max-w-[440px]">
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    className="flex-1 px-4 py-2.5 text-sm bg-transparent text-ink placeholder:text-gray-400 focus:outline-none min-w-0"
                  />
                  <button
                    onClick={() => setShowModal(true)}
                    className="bg-ink text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-gray-800 transition-colors whitespace-nowrap flex-shrink-0"
                  >
                    Notify Me
                  </button>
                </div>
                <p className="text-xs text-gray-400 pl-2">*Don&apos;t worry, we will not spam you :)</p>

                {/* Register CTA */}
                <button
                  onClick={() => setShowModal(true)}
                  className="inline-flex items-center gap-3 mt-2 group w-fit"
                >
                  <span className="w-12 h-12 rounded-full bg-primary flex items-center justify-center shadow-lg shadow-primary/30 group-hover:bg-primary-dark transition-all duration-200 pulse-glow flex-shrink-0">
                    <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
                    </svg>
                  </span>
                  <span className="text-sm font-semibold text-ink group-hover:text-primary transition-colors">
                    Register for your slot →
                  </span>
                </button>
              </div>

              {/* Stats */}
              <div className="flex items-center gap-10 mt-14 pt-8 border-t border-gray-100">
                {[
                  { n: '100%', label: 'Job Support' },
                  { n: '1:1', label: 'Mentorship' },
                  { n: '1K+', label: 'Expected Learners' },
                ].map(s => (
                  <div key={s.label}>
                    <p className="text-2xl font-extrabold text-ink">{s.n}</p>
                    <p className="text-xs text-muted mt-0.5">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right column — floating card */}
            <div className="flex-1 flex justify-center lg:justify-end items-center w-full lg:py-16">
              {/* Extra padding so chips don't clip */}
              <div className="relative w-full max-w-[340px] mx-auto lg:mx-0 pt-6 pb-6 pr-6 pl-2">

                {/* Main card */}
                <div className="float bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
                  {/* Green header */}
                  <div className="bg-gradient-to-br from-primary to-primary-dark p-6 text-white">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-bold opacity-80 uppercase tracking-wider">Python Cohort 1.0</span>
                      <span className="w-2 h-2 bg-white rounded-full opacity-70 pulse-glow" />
                    </div>
                    <p className="text-3xl font-extrabold">Coming Soon</p>
                  </div>

                  {/* Body */}
                  <div className="p-6 flex flex-col items-center justify-center text-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-lg font-extrabold text-ink">Coming Soon</p>
                      <p className="text-xs text-muted mt-1">Details will be revealed closer to launch</p>
                    </div>
                    <button
                      onClick={() => setShowModal(true)}
                      className="w-full py-3 bg-ink text-white text-sm font-semibold rounded-2xl hover:bg-gray-800 transition-colors mt-1"
                    >
                      Register for Slot →
                    </button>
                  </div>
                </div>

                {/* Chip — top right */}
                <div className="absolute top-0 right-0 bg-white rounded-2xl shadow-xl border border-gray-100 px-3 py-2.5 flex items-center gap-2">
                  <span className="text-base">🔥</span>
                  <div>
                    <p className="text-[11px] font-bold text-ink leading-tight">Seats Filling Fast</p>
                    <p className="text-[10px] text-muted">Limited slots</p>
                  </div>
                </div>

                {/* Chip — bottom left */}
                <div className="absolute bottom-0 left-0 bg-primary rounded-2xl shadow-xl px-3 py-2.5 flex items-center gap-2">
                  <svg className="w-4 h-4 text-white flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <p className="text-[11px] font-bold text-white leading-tight">Free to Register</p>
                    <p className="text-[10px] text-white/70">No payment needed</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* ── COURSES STRIP ── */}
        <section id="courses" className="relative z-10 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-6 md:px-12 py-10">
            <div className="flex flex-col sm:flex-row sm:items-center gap-5">
              <p className="text-xs font-semibold text-muted uppercase tracking-widest flex-shrink-0">Our Programs</p>
              <div className="flex flex-wrap gap-3">
                {courses.map(c => (
                  <button
                    key={c.name}
                    onClick={c.active ? () => setShowModal(true) : undefined}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium border transition-all duration-200 ${
                      c.active
                        ? 'bg-ink text-white border-ink hover:bg-gray-800 cursor-pointer'
                        : 'bg-white text-gray-400 border-gray-200 cursor-default'
                    }`}
                  >
                    <span>{c.emoji}</span>
                    <span>{c.name}</span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${c.active ? 'bg-primary text-white' : 'bg-gray-100 text-gray-400'}`}>
                      {c.status}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── ABOUT ── */}
        <section id="about" className="relative z-10 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-6 md:px-12 py-12">
            <div className="flex flex-col lg:flex-row items-start gap-10">
              <div className="lg:w-72 flex-shrink-0">
                <p className="text-xs font-semibold text-muted uppercase tracking-widest mb-3">Why Thrivd</p>
                <h2 className="text-2xl font-extrabold text-ink mb-3 leading-snug">
                  Education that reforms<br />people the most.
                </h2>
                <p className="text-muted text-sm leading-relaxed">
                  Structured live cohorts, real mentors, and industry projects — everything you need to go from zero to hired.
                </p>
              </div>
              <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
                {[
                  { icon: '🎥', t: 'Live Classes', d: '3× per week, weekday evenings' },
                  { icon: '🧑‍💻', t: 'Real Projects', d: '10+ portfolio-ready builds' },
                  { icon: '💬', t: 'Mentorship', d: '1:1 sessions with industry pros' },
                  { icon: '🎓', t: 'Career Help', d: 'Resume, LinkedIn & mock interviews' },
                ].map(f => (
                  <div key={f.t} className="flex items-start gap-3 bg-gray-50 hover:bg-gray-100 rounded-2xl px-4 py-4 transition-colors">
                    <span className="text-xl mt-0.5 flex-shrink-0">{f.icon}</span>
                    <div>
                      <p className="text-sm font-semibold text-ink">{f.t}</p>
                      <p className="text-xs text-muted mt-0.5 leading-relaxed">{f.d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── FOOTER ── */}
        <footer className="relative z-10 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-6 md:px-12 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Social icons */}
          <div className="flex items-center gap-3">
            {[
              { label: 'Twitter', path: 'M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84' },
              { label: 'LinkedIn', path: 'M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 6a2 2 0 100-4 2 2 0 000 4z' },
              { label: 'Instagram', path: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z' },
              { label: 'YouTube', path: 'M19.59 6.69a4.83 4.83 0 01-3.77-2.75 12.68 12.68 0 00-8.45 0A4.83 4.83 0 013.6 6.69 28.1 28.1 0 003 12a28.1 28.1 0 00.59 5.31 4.83 4.83 0 003.77 2.75 12.68 12.68 0 008.45 0 4.83 4.83 0 003.77-2.75A28.1 28.1 0 0021 12a28.1 28.1 0 00-.41-5.31zM10 15V9l5 3z' },
            ].map(s => (
              <a
                key={s.label}
                href="#"
                aria-label={s.label}
                className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:border-ink hover:text-ink transition-all duration-200"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d={s.path} />
                </svg>
              </a>
            ))}
          </div>

            {/* Right links */}
            <div className="flex items-center gap-6 text-xs text-muted">
              <a href="#" className="hover:text-ink transition-colors">FAQ</a>
              <a href="#" className="hover:text-ink transition-colors border-b border-ink text-ink font-medium pb-0.5">Privacy Policy</a>
              <a href="mailto:hello@thrivd.com" className="hover:text-ink transition-colors">Email Us</a>
            </div>
          </div>
        </footer>

      </div>
    </>
  )
}
