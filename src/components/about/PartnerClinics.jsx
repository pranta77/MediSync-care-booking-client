
import {
  Building2,
  MapPin,
  Stethoscope,
  ArrowUpRight,
} from "lucide-react";

const partnerClinics = [
  {
    name: "City Medical Center",
    location: "Dhaka, Bangladesh",
    specialty: "General & Specialized Care",
    icon: Building2,
  },
  {
    name: "Green Life Healthcare",
    location: "Chattogram, Bangladesh",
    specialty: "Patient-Focused Healthcare",
    icon: Stethoscope,
  },
  {
    name: "Modern Care Hospital",
    location: "Sylhet, Bangladesh",
    specialty: "Multidisciplinary Medical Services",
    icon: Building2,
  },
];

export default function PartnerClinics() {
  return (
    <section className="bg-soft-white px-4 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="rounded-full bg-ice/60 px-4 py-2 text-sm font-semibold text-navy">
            Our Network
          </span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            Healthcare Partners
          </h2>

          <p className="mt-4 text-base leading-7 text-slate-500">
            We aim to connect patients with accessible healthcare
            services through a trusted network of medical centers
            and healthcare professionals.
          </p>
        </div>

        {/* Partner Cards */}
        <div className="grid gap-6 md:grid-cols-3">
          {partnerClinics.map((clinic) => {
            const Icon = clinic.icon;

            return (
              <article
                key={clinic.name}
                className="group rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-ice/60 text-navy transition group-hover:bg-navy group-hover:text-white">
                    <Icon size={27} />
                  </div>

                  <ArrowUpRight
                    size={20}
                    className="text-slate-400 transition group-hover:text-coral"
                  />
                </div>

                <h3 className="mt-7 text-xl font-bold text-navy">
                  {clinic.name}
                </h3>

                <p className="mt-3 flex items-center gap-2 text-sm text-slate-500">
                  <MapPin size={16} className="shrink-0 text-coral" />
                  {clinic.location}
                </p>

                <div className="mt-5 border-t border-slate-100 pt-5">
                  <p className="text-sm font-medium text-slate-600">
                    {clinic.specialty}
                  </p>

                  <p className="mt-3 text-xs font-medium text-amber-600">
                    Illustrative demo partner
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
