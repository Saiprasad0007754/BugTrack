import { Bug, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react'
import { Link, Outlet } from 'react-router-dom'

const currentYear = new Date().getFullYear()

export default function AuthLayout() {
  return (
    <main className="min-h-screen bg-slate-50 lg:grid lg:grid-cols-[1.05fr_0.95fr]">
      <section className="relative hidden min-h-screen overflow-hidden bg-[#101a35] px-12 py-10 text-white lg:flex lg:flex-col lg:justify-between xl:px-20">
        <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="absolute -right-36 bottom-0 h-96 w-96 rounded-full bg-sky-400/10 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.07)_1px,transparent_0)] bg-[size:28px_28px]" />

        <Link to="/" className="relative z-10 inline-flex w-fit items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-indigo-500 shadow-lg shadow-indigo-950/30">
            <Bug className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="text-xl font-bold tracking-tight">BugTrack</span>
        </Link>

        <div className="relative z-10 max-w-xl py-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-indigo-100">
            <Sparkles className="h-3.5 w-3.5 text-indigo-300" aria-hidden="true" />
            A clearer way to ship better software
          </span>
          <h1 className="mt-7 text-5xl font-semibold leading-[1.12] tracking-tight xl:text-6xl">
            Every issue,
            <br />
            <span className="text-indigo-300">one step</span> closer
            <br />
            to better.
          </h1>
          <p className="mt-6 max-w-md text-base leading-7 text-slate-300">
            Keep your team focused, your reports organized, and your product moving forward.
          </p>
          <div className="mt-10 flex flex-wrap gap-5 text-sm text-slate-300">
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-300" aria-hidden="true" />
              A shared source of truth
            </span>
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-indigo-300" aria-hidden="true" />
              Secure by design
            </span>
          </div>
        </div>

        <p className="relative z-10 text-xs text-slate-400">
          © {currentYear} BugTrack. Built for teams that care.
        </p>
      </section>

      <section className="flex min-h-screen flex-col px-5 py-7 sm:px-8 lg:items-center lg:justify-center lg:px-12">
        <Link to="/" className="mb-10 inline-flex items-center gap-2.5 lg:hidden">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-indigo-600 text-white">
            <Bug className="h-4.5 w-4.5" aria-hidden="true" />
          </span>
          <span className="text-lg font-bold tracking-tight text-slate-900">BugTrack</span>
        </Link>
        <div className="mx-auto w-full max-w-md">
          <Outlet />
        </div>
      </section>
    </main>
  )
}
