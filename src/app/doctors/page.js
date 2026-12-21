
"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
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
  Loader2,
} from "lucide-react";
import Image from "next/image";

const departments = [
  "All Departments",
  "Cardiology",
  "Neurology",
  "Pediatrics",
  "Dermatology",
  "Orthopedics",
  "General Medicine",
];

const ITEMS_PER_PAGE = 6;

// Main Doctors Page Content
function DoctorsPageContent() {
  const searchParams = useSearchParams();
  const initialDepartment = searchParams.get("department");

  // Doctor data
  const [doctors, setDoctors] = useState([]);
  const [totalDoctors, setTotalDoctors] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  // Loading and error
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Filters
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState(
    departments.includes(initialDepartment)
      ? initialDepartment
      : "All Departments"
  );

  const [location, setLocation] = useState("");
  const [minFee, setMinFee] = useState("");
  const [maxFee, setMaxFee] = useState("");
  const [sort, setSort] = useState("recommended");
  const [currentPage, setCurrentPage] = useState(1);
  const [retryCount, setRetryCount] = useState(0);

  // Fetch doctors from backend
  useEffect(() => {
    let isMounted = true;

    const fetchDoctors = async () => {
      try {
        setLoading(true);
        setError("");

        const params = new URLSearchParams({
          page: currentPage.toString(),
          limit: ITEMS_PER_PAGE.toString(),
          sort,
        });

        if (search.trim()) {
          params.set("search", search.trim());
        }

        if (department !== "All Departments") {
          params.set("department", department);
        }

        if (location.trim()) {
          params.set("location", location.trim());
        }

        if (minFee !== "") {
          params.set("minFee", minFee);
        }

        if (maxFee !== "") {
          params.set("maxFee", maxFee);
        }

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/doctors?${params.toString()}`
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch doctors.");
        }

        if (!isMounted) return;

        setDoctors(data.doctors || []);
        setTotalDoctors(data.totalDoctors || 0);
        setTotalPages(data.totalPages || 0);
      } catch (error) {
        console.error("Fetch doctors error:", error);

        if (!isMounted) return;

        setDoctors([]);
        setTotalDoctors(0);
        setTotalPages(0);
        setError(error.message || "Something went wrong.");
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchDoctors();

    return () => {
      isMounted = false;
    };
  }, [
    search,
    department,
    location,
    minFee,
    maxFee,
    sort,
    currentPage,
    retryCount,
  ]);

  // Reset filters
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
              <span>{totalDoctors} specialists found</span>
            </div>
          </div>

          <div className="grid items-start gap-8 lg:grid-cols-[260px_1fr]">
            {/* Filters Sidebar */}
            <aside className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-navy">Filters</h3>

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
                    {doctors.length}
                  </span>{" "}
                  of{" "}
                  <span className="font-semibold text-navy">
                    {totalDoctors}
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

              {/* Loading and Results */}
              {loading ? (
                <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white py-20">
                  <Loader2 size={32} className="animate-spin text-coral" />
                  <p className="mt-4 text-sm text-slate-500">
                    Loading specialists...
                  </p>
                </div>
              ) : error ? (
                <div className="rounded-2xl border border-red-200 bg-white px-6 py-16 text-center">
                  <h3 className="text-lg font-bold text-navy">
                    Unable to load specialists
                  </h3>

                  <p className="mt-2 text-sm text-slate-500">{error}</p>

                  <button
                    type="button"
                    onClick={() => setRetryCount((count) => count + 1)}
                    className="mt-5 rounded-xl bg-navy px-5 py-3 text-sm font-semibold text-white hover:bg-deep-slate"
                  >
                    Try Again
                  </button>
                </div>
              ) : doctors.length > 0 ? (
                <div className="grid gap-5 xl:grid-cols-2">
                  {doctors.map((doctor) => (
                    <article
                      key={doctor._id}
                      className="rounded-2xl border border-slate-200 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-ice hover:shadow-xl hover:shadow-navy/5 sm:p-6"
                    >
                      <div className="flex items-start gap-4">
                        <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-ice/60 text-xl font-bold text-navy">
                          {doctor.profileImage ? (
                            <Image
                              src={doctor.profileImage}
                              alt={doctor.fullName}
                              className="h-full w-full object-cover"
                              width={500}
                              height={500}
                            />
                          ) : (
                            doctor.fullName
                              .split(" ")
                              .slice(0, 2)
                              .map((word) => word[0])
                              .join("")
                          )}
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-bold text-navy">
                              {doctor.fullName}
                            </h3>

                            <BadgeCheck
                              size={17}
                              className="text-emerald-500"
                            />
                          </div>

                          <p className="mt-1 text-sm font-medium text-coral">
                            {doctor.specialization}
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
                            {doctor.averageRating || "New"}
                          </strong>
                          ({doctor.totalReviews || 0} reviews)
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
                            ৳{doctor.consultationFee}
                          </p>

                          <p className="text-xs text-slate-500">
                            {doctor.experience} years experience
                          </p>
                        </div>

                        <Link
                          href={`/doctors/${doctor._id}`}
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
              {!loading && !error && totalDoctors > 0 && (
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
                      setCurrentPage((page) => Math.min(totalPages, page + 1))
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

// Suspense wrapper required for useSearchParams during production build
export default function DoctorsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <p className="text-navy">Loading doctors...</p>
        </div>
      }
    >
      <DoctorsPageContent />
    </Suspense>
  );
}
