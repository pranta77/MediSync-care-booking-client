
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  MapPin,
  SlidersHorizontal,
  Star,
  ArrowUpRight,
  Stethoscope,
  ChevronLeft,
  ChevronRight,
  BadgeCheck,
  X,
} from "lucide-react";

const departments = [
  "All Departments",
  "Cardiology",
  "Neurology",
  "Pediatrics",
  "Dermatology",
  "Orthopedics",
  "General Medicine",
];

// Temporary UI preview data. Replace with API data later.
const demoDoctors = [
  {
    id: 1,
    name: "Dr. Sarah Ahmed",
    specialty: "Cardiology",
    qualification: "MBBS, MD (Cardiology)",
    location: "Chattogram",
    fee: 1200,
    rating: 4.9,
    reviews: 124,
    experience: "12 years",
    initials: "SA",
  },
  {
    id: 2,
    name: "Dr. Rahim Hasan",
    specialty: "Neurology",
    qualification: "MBBS, FCPS (Neurology)",
    location: "Dhaka",
    fee: 1500,
    rating: 4.8,
    reviews: 98,
    experience: "10 years",
    initials: "RH",
  },
  {
    id: 3,
    name: "Dr. Nusrat Jahan",
    specialty: "Pediatrics",
    qualification: "MBBS, DCH",
    location: "Chattogram",
    fee: 900,
    rating: 4.9,
    reviews: 86,
    experience: "8 years",
    initials: "NJ",
  },
  {
    id: 4,
    name: "Dr. Tanvir Hossain",
    specialty: "Dermatology",
    qualification: "MBBS, DDV",
    location: "Dhaka",
    fee: 1100,
    rating: 4.7,
    reviews: 75,
    experience: "9 years",
    initials: "TH",
  },
  {
    id: 5,
    name: "Dr. Farhana Islam",
    specialty: "Orthopedics",
    qualification: "MBBS, MS (Orthopedics)",
    location: "Chattogram",
    fee: 1300,
    rating: 4.8,
    reviews: 112,
    experience: "11 years",
    initials: "FI",
  },
  {
    id: 6,
    name: "Dr. Imran Kabir",
    specialty: "General Medicine",
    qualification: "MBBS, FCPS (Medicine)",
    location: "Dhaka",
    fee: 800,
    rating: 4.6,
    reviews: 64,
    experience: "7 years",
    initials: "IK",
  },
];

const ITEMS_PER_PAGE = 6;

export default function DoctorsPage() {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All Departments");
  const [location, setLocation] = useState("");
  const [minFee, setMinFee] = useState("");
  const [maxFee, setMaxFee] = useState("");
  const [sort, setSort] = useState("recommended");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredDoctors = useMemo(() => {
    let result = demoDoctors.filter((doctor) => {
      const matchesSearch =
        doctor.name.toLowerCase().includes(search.toLowerCase()) ||
        doctor.specialty.toLowerCase().includes(search.toLowerCase());

      const matchesDepartment =
        department === "All Departments" ||
        doctor.specialty === department;

      const matchesLocation =
        doctor.location.toLowerCase().includes(location.toLowerCase());

      const matchesMinFee =
        minFee === "" || doctor.fee >= Number(minFee);

      const matchesMaxFee =
        maxFee === "" || doctor.fee <= Number(maxFee);

      return (
        matchesSearch &&
        matchesDepartment &&
        matchesLocation &&
        matchesMinFee &&
        matchesMaxFee
      );
    });

    if (sort === "fee-low") {
      result.sort((a, b) => a.fee - b.fee);
    } else if (sort === "fee-high") {
      result.sort((a, b) => b.fee - a.fee);
    } else if (sort === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [search, department, location, minFee, maxFee, sort]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredDoctors.length / ITEMS_PER_PAGE)
  );

  const paginatedDoctors = filteredDoctors.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const resetFilters = () => {
    setSearch("");
    setDepartment("All Departments");
    setLocation("");
    setMinFee("");
    setMaxFee("");
    setSort("recommended");
    setCurrentPage(1);
  };

  const hasActiveFilters =
    search ||
    department !== "All Departments" ||
    location ||
    minFee ||
    maxFee ||
    sort !== "recommended";

  return (
    <main className="min-h-screen bg-soft-white">
      {/* Page Header */}
      <section className="bg-navy px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-ice/20 bg-ice/10 px-4 py-2 text-sm font-medium text-ice">
              <Stethoscope size={16} />
              Find Your Specialist
            </span>

            <h1 className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Find the Right Doctor for Your{" "}
              <span className="text-ice">Health</span>
            </h1>

            <p className="mt-5 max-w-xl leading-7 text-slate-300">
              Explore medical specialists by department, location, and
              consultation fee to find a suitable healthcare professional.
            </p>
          </div>

          {/* Search */}
          <div className="mt-9 flex max-w-3xl flex-col gap-3 rounded-2xl bg-white p-3 shadow-xl sm:flex-row">
            <div className="flex flex-1 items-center gap-3 px-3">
              <Search className="shrink-0 text-slate-400" size={21} />
              <input
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search doctor or specialty..."
                className="w-full bg-transparent py-3 text-sm text-navy outline-none placeholder:text-slate-400"
              />
            </div>

            <button
              type="button"
              onClick={() => setCurrentPage(1)}
              className="rounded-xl bg-coral px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#f35454]"
            >
              Search Doctors
            </button>
          </div>
        </div>
      </section>

      {/* Doctors Listing */}
      <section className="px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          {/* Preview Notice */}
          <p className="mb-6 rounded-xl border border-ice bg-ice/30 px-4 py-3 text-sm text-deep-slate">
            Preview mode: These are sample listings for UI development, not
            verified real doctors.
          </p>

          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-bold text-navy sm:text-3xl">
                Explore Specialists
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Find healthcare professionals for your needs.
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm text-slate-600">
              <SlidersHorizontal size={17} />
              <span>
                {filteredDoctors.length} specialists found
              </span>
            </div>
          </div>

          <div className="grid items-start gap-8 lg:grid-cols-[260px_1fr]">
            {/* Filters Sidebar */}
            <aside className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-navy">
                  Filters
                </h3>

                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="text-xs font-semibold text-coral hover:underline"
                  >
                    Clear all
                  </button>
                )}
              </div>

              {/* Department */}
              <div className="mt-7">
                <label className="mb-3 block text-sm font-semibold text-navy">
                  Medical Department
                </label>

                <select
                  value={department}
                  onChange={(e) => {
                    setDepartment(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-navy outline-none focus:border-coral"
                >
                  {departments.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              {/* Location */}
              <div className="mt-6">
                <label className="mb-3 block text-sm font-semibold text-navy">
                  Location
                </label>

                <div className="flex items-center gap-2 rounded-xl border border-slate-200 px-3">
                  <MapPin size={17} className="text-slate-400" />
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => {
                      setLocation(e.target.value);
                      setCurrentPage(1);
                    }}
                    placeholder="Enter city..."
                    className="w-full py-3 text-sm text-navy outline-none placeholder:text-slate-400"
                  />
                </div>
              </div>

              {/* Consultation Fee */}
              <div className="mt-6">
                <label className="mb-3 block text-sm font-semibold text-navy">
                  Consultation Fee (BDT)
                </label>

                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="number"
                    min="0"
                    value={minFee}
                    onChange={(e) => {
                      setMinFee(e.target.value);
                      setCurrentPage(1);
                    }}
                    placeholder="Min fee"
                    className="w-full min-w-0 rounded-xl border border-slate-200 px-3 py-3 text-sm text-navy outline-none focus:border-coral"
                  />

                  <input
                    type="number"
                    min="0"
                    value={maxFee}
                    onChange={(e) => {
                      setMaxFee(e.target.value);
                      setCurrentPage(1);
                    }}
                    placeholder="Max fee"
                    className="w-full min-w-0 rounded-xl border border-slate-200 px-3 py-3 text-sm text-navy outline-none focus:border-coral"
                  />
                </div>
              </div>
            </aside>

            {/* Results */}
            <div>
              <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <p className="text-sm text-slate-500">
                  Showing{" "}
                  <span className="font-semibold text-navy">
                    {paginatedDoctors.length}
                  </span>{" "}
                  of{" "}
                  <span className="font-semibold text-navy">
                    {filteredDoctors.length}
                  </span>{" "}
                  specialists
                </p>

                <select
                  value={sort}
                  onChange={(e) => {
                    setSort(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-navy outline-none focus:border-coral"
                  aria-label="Sort doctors"
                >
                  <option value="recommended">Recommended</option>
                  <option value="rating">Highest Rated</option>
                  <option value="fee-low">Fee: Low to High</option>
                  <option value="fee-high">Fee: High to Low</option>
                </select>
              </div>

              {/* Doctor Cards */}
              {paginatedDoctors.length > 0 ? (
                <div className="grid gap-5 xl:grid-cols-2">
                  {paginatedDoctors.map((doctor) => (
                    <article
                      key={doctor.id}
                      className="rounded-2xl border border-slate-200 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-ice hover:shadow-xl hover:shadow-navy/5 sm:p-6"
                    >
                      <div className="flex items-start gap-4">
                        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-ice/60 text-xl font-bold text-navy">
                          {doctor.initials}
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-bold text-navy">
                              {doctor.name}
                            </h3>
                            <BadgeCheck
                              size={17}
                              className="text-emerald-500"
                            />
                          </div>

                          <p className="mt-1 text-sm font-medium text-coral">
                            {doctor.specialty}
                          </p>

                          <p className="mt-1 text-xs text-slate-500">
                            {doctor.qualification}
                          </p>
                        </div>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 border-y border-slate-100 py-4 text-sm text-slate-600">
                        <span className="flex items-center gap-1.5">
                          <Star
                            size={16}
                            className="fill-amber-400 text-amber-400"
                          />
                          <strong className="text-navy">
                            {doctor.rating}
                          </strong>
                          ({doctor.reviews})
                        </span>

                        <span className="flex items-center gap-1.5">
                          <MapPin size={16} />
                          {doctor.location}
                        </span>
                      </div>

                      <div className="mt-4 flex items-center justify-between gap-3">
                        <div>
                          <p className="text-xs text-slate-500">
                            Consultation Fee
                          </p>
                          <p className="mt-1 text-lg font-bold text-navy">
                            ৳{doctor.fee}
                          </p>
                          <p className="text-xs text-slate-500">
                            {doctor.experience} experience
                          </p>
                        </div>

                        <Link
                          href={`/doctors/${doctor.id}`}
                          className="inline-flex items-center gap-2 rounded-xl bg-navy px-4 py-3 text-sm font-semibold text-white transition hover:bg-deep-slate"
                        >
                          View Profile
                          <ArrowUpRight size={16} />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-ice/50 text-navy">
                    <Search size={25} />
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-navy">
                    No specialists found
                  </h3>

                  <p className="mt-2 text-sm text-slate-500">
                    Try changing your search or filters.
                  </p>

                  <button
                    type="button"
                    onClick={resetFilters}
                    className="mt-5 rounded-xl bg-navy px-5 py-3 text-sm font-semibold text-white hover:bg-deep-slate"
                  >
                    Clear Filters
                  </button>
                </div>
              )}

              {/* Pagination */}
              {filteredDoctors.length > 0 && (
                <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setCurrentPage((page) => Math.max(1, page - 1))
                    }
                    disabled={currentPage === 1}
                    aria-label="Previous page"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-navy transition hover:border-navy disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ChevronLeft size={18} />
                  </button>

                  {Array.from({ length: totalPages }).map((_, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => setCurrentPage(index + 1)}
                      aria-label={`Page ${index + 1}`}
                      aria-current={
                        currentPage === index + 1 ? "page" : undefined
                      }
                      className={`h-10 w-10 rounded-xl text-sm font-semibold transition ${
                        currentPage === index + 1
                          ? "bg-navy text-white"
                          : "border border-slate-200 bg-white text-navy hover:border-navy"
                      }`}
                    >
                      {index + 1}
                    </button>
                  ))}

                  <button
                    type="button"
                    onClick={() =>
                      setCurrentPage((page) =>
                        Math.min(totalPages, page + 1)
                      )
                    }
                    disabled={currentPage === totalPages}
                    aria-label="Next page"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-navy transition hover:border-navy disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
