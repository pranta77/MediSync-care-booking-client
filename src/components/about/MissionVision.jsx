
import { Eye, HeartHandshake, Target } from "lucide-react";

export default function MissionVision() {
  return (
    <section
      id="our-mission"
      className="bg-soft-white px-4 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="rounded-full bg-ice/60 px-4 py-2 text-sm font-semibold text-navy">
            Our Purpose
          </span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            Driven by a Better Healthcare Experience
          </h2>

          <p className="mt-4 text-base leading-7 text-slate-500">
            Our mission and vision guide everything we do to make
            healthcare more accessible, convenient, and patient-focused.
          </p>
        </div>

        {/* Mission and Vision Cards */}
        <div className="grid gap-6 md:grid-cols-2">
          {/* Mission */}
          <article className="group rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-9">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-coral/10 text-coral transition group-hover:bg-coral group-hover:text-white">
              <Target size={28} />
            </div>

            <h3 className="mt-7 text-2xl font-bold text-navy">
              Our Mission
            </h3>

            <p className="mt-4 leading-8 text-slate-600">
              To simplify the healthcare journey by connecting patients
              with qualified healthcare professionals, making appointment
              booking easier, and supporting a more convenient care
              experience for everyone.
            </p>
          </article>

          {/* Vision */}
          <article className="group rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-9">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-ice text-navy transition group-hover:bg-navy group-hover:text-white">
              <Eye size={28} />
            </div>

            <h3 className="mt-7 text-2xl font-bold text-navy">
              Our Vision
            </h3>

            <p className="mt-4 leading-8 text-slate-600">
              To build a trusted digital healthcare platform where
              people can discover specialists, manage appointments,
              and access healthcare services with greater confidence
              and convenience.
            </p>
          </article>
        </div>

        {/* Core Belief */}
        <div className="mt-8 flex flex-col items-center gap-4 rounded-3xl bg-navy px-6 py-8 text-center sm:flex-row sm:px-10 sm:text-left">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-ice/15 text-ice">
            <HeartHandshake size={29} />
          </div>

          <div>
            <h3 className="text-lg font-bold text-white">
              Healthcare Starts with People
            </h3>

            <p className="mt-2 text-sm leading-7 text-slate-300">
              We believe that better healthcare begins with trust,
              accessibility, and putting patient needs first.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
