"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { Doctor } from "@/types/doctor";

type ApiResponse = {
  data: Doctor[];
};

export default function DoctorsPage() {
  const router = useRouter();
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    fetch("/api/doctors")
      .then((response) => response.json() as Promise<ApiResponse>)
      .then(({ data }) => {
        setDoctors(data);
        setStatus("ready");
      })
      .catch(() => {
        setStatus("error");
      });
  }, []);

  return (
    <main className="min-h-screen bg-stone-50 px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8">
          <p className="text-sm font-medium text-[var(--brand)]">
            Schedula
          </p>

          <h1 className="mt-2 text-3xl font-semibold">
            Our Doctors
          </h1>

          <p className="mt-2 text-[var(--muted)]">
            Choose a doctor for your appointment.
          </p>
        </header>

        {status === "loading" && (
          <p>Loading doctors...</p>
        )}

        {status === "error" && (
          <p>We couldn&apos;t load the doctors.</p>
        )}

        {status === "ready" && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {doctors.map((doctor) => (
              <div
                key={doctor.id}
                className="rounded-xl border border-[var(--line)] bg-white p-6"
              >
                <div className="grid size-14 place-items-center rounded-full bg-emerald-100 font-semibold text-[var(--brand-deep)]">
                  {doctor.initials}
                </div>

                <h2 className="mt-5 text-lg font-semibold">
                  {doctor.name}
                </h2>

                <p className="mt-1 text-sm text-[var(--brand)]">
                  {doctor.specialty}
                </p>

                <p className="mt-3 text-sm text-[var(--muted)]">
                  {doctor.experience} years of experience
                </p>

                <button
                  type="button"
                  onClick={() => router.push(`/booking?doctor=${doctor.id}`)}
                  className="mt-5 w-full rounded-lg bg-[var(--brand)] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[var(--brand-deep)]"
                >
                  Select Doctor
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}