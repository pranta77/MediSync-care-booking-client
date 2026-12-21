import {
  ShieldCheck,
  UserCheck,
  LockKeyhole,
  HeartHandshake,
} from "lucide-react";

const standards = [
  {
    icon: UserCheck,
    title: "Professional Verification",
    description:
      "We aim to help patients connect with qualified medical professionals through a doctor verification process.",
  },
  {
    icon: ShieldCheck,
    title: "Patient Safety First",
    description:
      "We prioritize patient safety by encouraging responsible healthcare practices and informed medical decisions.",
  },
  {
    icon: LockKeyhole,
    title: "Privacy & Confidentiality",
    description:
      "We value personal health information and aim to handle patient data with care and respect.",
  },
  {
    icon: HeartHandshake,
    title: "Quality-Focused Care",
    description:
      "We support a reliable healthcare experience through transparent information and accessible appointment booking.",
  },
];

export default function ClinicalStandards() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="rounded-full bg-ice px-4 py-2 text-sm font-semibold text-navy">
            Our Commitment
          </span>

          <h2 className="mt-5 text-3xl font-bold text-navy sm:text-4xl">
            Our Clinical Standards
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            We are committed to building a healthcare platform centered on
            trust, safety, privacy, and a better patient experience.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {standards.map((standard) => {
            const Icon = standard.icon;

            return (
              <div
                key={standard.title}
                className="rounded-2xl border border-slate-100 bg-soft-white p-6 transition-shadow hover:shadow-lg"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-ice text-navy">
                  <Icon size={24} />
                </div>

                <h3 className="text-lg font-bold text-navy">
                  {standard.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {standard.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}