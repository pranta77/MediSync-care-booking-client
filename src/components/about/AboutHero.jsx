
import Link from "next/link";
import {
  ArrowRight,
  HeartPulse,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";

export default function AboutHero() {
  return (
    <section className="relative overflow-hidden bg-navy px-4 py-20 sm:py-28">
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-ice/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-20 h-80 w-80 rounded-full bg-coral/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
        {/* Hero Content */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-ice/20 bg-ice/10 px-4 py-2 text-sm font-semibold text-ice">
            <HeartPulse size={16} />
            About MediSync
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            Healthcare That
            <span className="block text-ice">
              Puts People First.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
            At MediSync, we believe accessing quality healthcare should
            be simple, convenient, and reliable. We connect patients
            with trusted healthcare professionals through a seamless
            appointment booking experience.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/doctors"
              className="inline-flex items-center gap-2 rounded-xl bg-coral px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#f45454]"
            >
              Find a Specialist
              <ArrowRight size={18} />
            </Link>

            <Link
              href="#our-mission"
              className="inline-flex items-center rounded-xl border border-ice/30 px-6 py-3.5 text-sm font-semibold text-ice transition hover:bg-ice/10"
            >
              Discover Our Mission
            </Link>
          </div>
        </div>

        {/* Visual Section */}
        <div className="relative mx-auto w-full max-w-md">
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-sm sm:p-8">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-ice text-navy">
              <HeartPulse size={42} />
            </div>

            <h2 className="mt-7 text-2xl font-bold text-white">
              Care, Connected.
            </h2>

            <p className="mt-3 leading-7 text-slate-300">
              Bringing patients and healthcare professionals closer
              through accessible and coordinated care.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-3 rounded-xl bg-white/5 p-4">
                <div className="rounded-lg bg-ice/15 p-2 text-ice">
                  <Stethoscope size={21} />
                </div>
                <div>
                  <p className="font-semibold text-white">
                    Trusted Specialists
                  </p>
                  <p className="text-xs text-slate-400">
                    Connect with verified professionals
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl bg-white/5 p-4">
                <div className="rounded-lg bg-coral/15 p-2 text-coral">
                  <ShieldCheck size={21} />
                </div>
                <div>
                  <p className="font-semibold text-white">
                    Patient-Focused Care
                  </p>
                  <p className="text-xs text-slate-400">
                    A convenient healthcare experience
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-5 -right-4 z-0 h-24 w-24 rounded-3xl bg-coral/20 blur-xl" />
        </div>
      </div>
    </section>
  );
}
