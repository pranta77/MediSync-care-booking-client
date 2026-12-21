
import {
  Award,
  HeartPulse,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";

const teamMembers = [
  {
    name: "Dr. Sarah Ahmed",
    role: "Healthcare Advisory",
    specialty: "Patient Care & Clinical Guidance",
    icon: HeartPulse,
  },
  {
    name: "Dr. Mahmud Rahman",
    role: "Medical Consultant",
    specialty: "Healthcare Quality & Standards",
    icon: Stethoscope,
  },
  {
    name: "Dr. Nusrat Jahan",
    role: "Clinical Advisor",
    specialty: "Patient Safety & Care Coordination",
    icon: ShieldCheck,
  },
];

export default function AdvisoryTeam() {
  return (
    <section className="bg-white px-4 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="rounded-full bg-ice/60 px-4 py-2 text-sm font-semibold text-navy">
            Our People
          </span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            Healthcare Guidance You Can Trust
          </h2>

          <p className="mt-4 text-base leading-7 text-slate-500">
            Our advisory framework focuses on clinical quality,
            patient safety, and a better healthcare experience.
          </p>
        </div>

        {/* Team Cards */}
        <div className="grid gap-6 md:grid-cols-3">
          {teamMembers.map((member) => {
            const Icon = member.icon;

            return (
              <article
                key={member.name}
                className="group rounded-3xl border border-slate-200 bg-soft-white p-7 text-center transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-navy text-ice transition group-hover:bg-coral group-hover:text-white">
                  <Icon size={34} />
                </div>

                <h3 className="mt-6 text-xl font-bold text-navy">
                  {member.name}
                </h3>

                <p className="mt-2 text-sm font-semibold text-coral">
                  {member.role}
                </p>

                <p className="mt-3 text-sm leading-6 text-slate-500">
                  {member.specialty}
                </p>

                <div className="mt-6 flex items-center justify-center gap-2 border-t border-slate-200 pt-5 text-xs font-medium text-slate-500">
                  <Award size={15} className="text-coral" />
                  Illustrative team profile
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
