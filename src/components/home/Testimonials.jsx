
"use client";

import { useState } from "react";
import {
  Star,
  Quote,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const testimonials = [
  {
    name: "Sarah Ahmed",
    role: "Patient",
    initials: "SA",
    rating: 5,
    feedback:
      "The appointment booking process was simple and convenient. I could easily explore specialists and find a suitable consultation slot.",
  },
  {
    name: "Rahim Hasan",
    role: "Patient",
    initials: "RH",
    rating: 5,
    feedback:
      "The platform makes managing appointments much easier. I really appreciate having my healthcare information organized in one place.",
  },
  {
    name: "Nusrat Jahan",
    role: "Patient",
    initials: "NJ",
    rating: 5,
    feedback:
      "Finding the right medical specialist is straightforward. The clean interface makes the whole experience easy to understand.",
  },
  {
    name: "Tanvir Hossain",
    role: "Patient",
    initials: "TH",
    rating: 4,
    feedback:
      "A convenient way to explore healthcare services and manage consultation bookings without unnecessary complications.",
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const visibleTestimonials = [0, 1, 2].map(
    (offset) =>
      testimonials[(currentIndex + offset) % testimonials.length]
  );

  const handlePrevious = () => {
    setCurrentIndex((prev) =>
      (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const handleNext = () => {
    setCurrentIndex((prev) =>
      (prev + 1) % testimonials.length
    );
  };

  return (
    <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-[#BFE8F5]/50 px-4 py-2 text-sm font-semibold text-[#101B35]">
              Patient Experiences
            </span>

            <h2 className="mt-5 text-3xl font-bold tracking-tight text-[#101B35] sm:text-4xl">
              What Patients Say About{" "}
              <span className="text-[#FF6B6B]">MediSync</span>
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              Discover how a convenient healthcare experience can make
              managing appointments easier.
            </p>
          </div>

          {/* Slider Controls */}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={handlePrevious}
              aria-label="Previous testimonials"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 text-[#101B35] transition hover:border-[#101B35] hover:bg-[#101B35] hover:text-white"
            >
              <ChevronLeft size={22} />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonials"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-[#101B35] text-white transition hover:bg-[#263653]"
            >
              <ChevronRight size={22} />
            </button>
          </div>
        </div>

        {/* Testimonial Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleTestimonials.map((testimonial, index) => (
            <article
              key={`${testimonial.name}-${index}`}
              className="relative rounded-2xl border border-slate-100 bg-[#F5F8FC] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#BFE8F5] hover:shadow-xl hover:shadow-[#101B35]/5"
            >
              <Quote
                size={35}
                className="absolute right-7 top-7 text-[#BFE8F5]"
              />

              {/* Stars */}
              <div className="mb-6 flex gap-1">
                {Array.from({ length: 5 }).map((_, starIndex) => (
                  <Star
                    key={starIndex}
                    size={17}
                    className={
                      starIndex < testimonial.rating
                        ? "fill-[#FFB547] text-[#FFB547]"
                        : "text-slate-300"
                    }
                  />
                ))}
              </div>

              <p className="min-h-28 text-sm leading-7 text-slate-600">
                "{testimonial.feedback}"
              </p>

              {/* Patient Information */}
              <div className="mt-7 flex items-center gap-3 border-t border-slate-200 pt-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#101B35] text-sm font-bold text-[#BFE8F5]">
                  {testimonial.initials}
                </div>

                <div>
                  <h3 className="font-semibold text-[#101B35]">
                    {testimonial.name}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Slider Indicators */}
        <div className="mt-8 flex justify-center gap-2">
          {testimonials.map((testimonial, index) => (
            <button
              key={testimonial.name}
              type="button"
              onClick={() => setCurrentIndex(index)}
              aria-label={`Show testimonial ${index + 1}`}
              aria-current={currentIndex === index ? "true" : undefined}
              className={`h-2.5 rounded-full transition-all ${
                currentIndex === index
                  ? "w-8 bg-[#FF6B6B]"
                  : "w-2.5 bg-slate-300 hover:bg-slate-400"
              }`}
            />
          ))}
        </div>

        <p className="mt-5 text-center text-xs text-slate-400">
          Illustrative demo testimonials — replace with genuine patient
          feedback before production.
        </p>
      </div>
    </section>
  );
}
