
"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import { FileText, Send } from "lucide-react";

const initialFormData = {
  fullName: "",
  profileImage: "",
  department: "",
  specialization: "",
  qualification: "",
  experience: "",
  consultationFee: "",
  location: "",
  clinicName: "",
  licenseNumber: "",
  licenseDocumentUrl: "",
  bio: "",
};

const departments = [
  "Cardiology",
  "Neurology",
  "Pediatrics",
  "Dermatology",
  "Orthopedics",
  "General Medicine",
];

const inputClass =
  "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-navy outline-none transition focus:border-navy focus:ring-2 focus:ring-ice";

export default function DoctorApplicationPage() {
  const [formData, setFormData] = useState(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const tokenData = await authClient.token();

      if (tokenData.error || !tokenData.data?.token) {
        throw new Error("Please log in again to submit your application.");
      }

      const payload = {
        ...formData,
        experience: Number(formData.experience),
        consultationFee: Number(formData.consultationFee),
      };

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/doctors`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${tokenData.data.token}`,
          },
          body: JSON.stringify(payload),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to submit application.");
      }

      toast.success(data.message);
      setFormData(initialFormData);
    } catch (error) {
      toast.error(error.message || "Something went wrong.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderField = (label, name, required = false, type = "text") => (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block text-sm font-medium text-navy"
      >
        {label} {required && <span className="text-coral">*</span>}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        value={formData[name]}
        onChange={handleChange}
        required={required}
        min={type === "number" ? 0 : undefined}
        step={name === "consultationFee" ? "0.01" : "1"}
        className={inputClass}
        placeholder={`Enter ${label.toLowerCase()}`}
      />
    </div>
  );

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-8">
        <div className="mb-3 flex size-12 items-center justify-center rounded-xl bg-ice text-navy">
          <FileText size={24} />
        </div>

        <h1 className="text-2xl font-bold text-navy sm:text-3xl">
          Doctor Application
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Submit your professional information for MediSync verification.
          Your application will remain pending until reviewed by an admin.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-8 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-8"
      >
        <section>
          <h2 className="mb-5 text-lg font-semibold text-navy">
            Personal Information
          </h2>

          <div className="grid gap-5 sm:grid-cols-2">
            {renderField("Full Name", "fullName", true)}
            {renderField("Profile Image URL", "profileImage")}
          </div>
        </section>

        <section>
          <h2 className="mb-5 text-lg font-semibold text-navy">
            Professional Information
          </h2>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="department" className="mb-2 block text-sm font-medium text-navy">
                Department <span className="text-coral">*</span>
              </label>

              <select
                id="department"
                name="department"
                value={formData.department}
                onChange={handleChange}
                required
                className={inputClass}
              >
                <option value="">Select department</option>
                {departments.map((department) => (
                  <option key={department} value={department}>
                    {department}
                  </option>
                ))}
              </select>
            </div>

            {renderField("Specialization", "specialization", true)}
            {renderField("Qualification", "qualification", true)}
            {renderField("Experience (Years)", "experience", true, "number")}
            {renderField("Consultation Fee (BDT)", "consultationFee", true, "number")}
          </div>
        </section>

        <section>
          <h2 className="mb-5 text-lg font-semibold text-navy">
            Clinic & License Information
          </h2>

          <div className="grid gap-5 sm:grid-cols-2">
            {renderField("Location", "location", true)}
            {renderField("Clinic Name", "clinicName")}
            {renderField("License Number", "licenseNumber", true)}
            {renderField("License Document URL", "licenseDocumentUrl")}
          </div>
        </section>

        <section>
          <h2 className="mb-5 text-lg font-semibold text-navy">
            About You
          </h2>

          <label htmlFor="bio" className="mb-2 block text-sm font-medium text-navy">
            Professional Bio
          </label>

          <textarea
            id="bio"
            name="bio"
            rows={5}
            value={formData.bio}
            onChange={handleChange}
            placeholder="Write a short introduction about your professional experience..."
            className={`${inputClass} resize-none`}
          />
        </section>

        <div className="border-t border-gray-100 pt-6">
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-navy px-6 py-3 font-semibold text-white transition hover:bg-deep-slate disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            <Send size={18} />
            {isSubmitting ? "Submitting..." : "Submit Application"}
          </button>
        </div>
      </form>
    </div>
  );
}
