
import Link from "next/link";
import Image from "next/image";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

async function getFeaturedDoctors() {
  try {
    const response = await fetch(
      `${API_URL}/api/doctors?verified=true&sort=rating&limit=6`,
      { cache: "no-store" }
    );

    if (!response.ok) return [];

    const data = await response.json();
    return data.success ? data.doctors : [];
  } catch (error) {
    console.error("Failed to load featured doctors:", error);
    return [];
  }
}

export default async function FeaturedSpecialists() {
  const doctors = await getFeaturedDoctors();

  return (
    <section className="bg-soft-white px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-coral">
              Meet Our Experts
            </p>
            <h2 className="text-3xl font-bold text-navy sm:text-4xl">
              Featured Medical Specialists
            </h2>
            <p className="mt-3 max-w-2xl text-deep-slate">
              Connect with trusted, verified medical professionals for
              personalized healthcare.
            </p>
          </div>

          <Link
            href="/doctors"
            className="inline-flex items-center gap-2 font-semibold text-navy transition hover:text-coral"
          >
            View All Specialists <span aria-hidden="true">→</span>
          </Link>
        </div>

        {doctors.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {doctors.map((doctor) => (
              <article
                key={doctor._id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-center gap-4 p-5">
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-ice">
                    {doctor.profileImage ? (
                      <Image
                        src={doctor.profileImage}
                        alt={doctor.fullName}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-2xl font-bold text-navy">
                        {doctor.fullName?.charAt(0) || "D"}
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="mb-1 flex items-center gap-1.5">
                      <h3 className="truncate text-lg font-bold text-navy">
                        {doctor.fullName}
                      </h3>
                      <span
                        className="shrink-0 text-sky-600"
                        title="Verified specialist"
                        aria-label="Verified specialist"
                      >
                        ✓
                      </span>
                    </div>

                    <p className="text-sm font-medium text-coral">
                      {doctor.specialization}
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                      {doctor.qualification}
                    </p>
                  </div>
                </div>

                <div className="space-y-3 border-t border-slate-100 px-5 py-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">Department</span>
                    <span className="font-medium text-navy">
                      {doctor.department}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">Experience</span>
                    <span className="font-medium text-navy">
                      {doctor.experience} years
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">Consultation Fee</span>
                    <span className="font-bold text-navy">
                      ৳{doctor.consultationFee}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">Rating</span>
                    <span className="font-medium text-navy">
                      ⭐ {Number(doctor.averageRating || 0).toFixed(1)} (
                      {doctor.totalReviews || 0} reviews)
                    </span>
                  </div>
                </div>

                <div className="px-5 pb-5">
                  <Link
                    href={`/doctors/${doctor._id}`}
                    className="block rounded-xl bg-navy px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-coral"
                  >
                    View Profile & Book
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
            <h3 className="text-lg font-semibold text-navy">
              No Featured Specialists Yet
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Verified specialists will appear here once available.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
