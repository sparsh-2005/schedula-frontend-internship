"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";

export default function BookingPage() {
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const searchParams = useSearchParams();
  const doctorId = searchParams.get("doctor");
  
  if (confirmed) {
  return (
    <main className="min-h-screen bg-stone-50 px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-md rounded-xl border border-[var(--line)] bg-white p-8 text-center">
        <div className="mx-auto grid size-14 place-items-center rounded-full bg-emerald-100 text-2xl">
          ✓
        </div>

        <h1 className="mt-5 text-2xl font-semibold">
          Appointment Confirmed!
        </h1>

        <p className="mt-2 text-sm text-[var(--muted)]">
          Your appointment has been successfully booked.
        </p>

        <div className="mt-6 rounded-lg bg-stone-50 p-4 text-left text-sm">
          <p>
            <span className="font-medium">Doctor:</span> {doctorId}
          </p>
          <p className="mt-2">
            <span className="font-medium">Date:</span> {selectedDate}
          </p>
          <p className="mt-2">
            <span className="font-medium">Time:</span> {selectedTime}
          </p>
        </div>
      </div>
    </main>
  );
}
  return (
    <main className="min-h-screen bg-stone-50 px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-3xl">
        <p className="text-sm font-medium text-[var(--brand)]">
          Schedula
        </p>

        <h1 className="mt-2 text-3xl font-semibold">
          Book an Appointment
        </h1>

        <p className="mt-2 text-[var(--muted)]">
          Select a date and time for your appointment.
        </p>

        <div className="mt-8 rounded-xl border border-[var(--line)] bg-white p-6">
          <p className="text-sm text-[var(--muted)]">
            Selected doctor
          </p>

          <p className="mt-1 font-semibold">
            Doctor ID: {doctorId}
          </p>

          <h2 className="mt-8 font-semibold">
            Available slots
          </h2>

          <p className="mt-2 text-sm text-[var(--muted)]">
            Choose an available date and time.
          </p>
          <div className="mt-5">
  <label className="block text-sm font-medium">
    Select date
  </label>

  <input
    type="date"
    value={selectedDate}
    onChange={(e) => setSelectedDate(e.target.value)}
    className="mt-2 rounded-lg border border-[var(--line)] px-4 py-3"
  />
</div>

<div className="mt-6">
  <p className="text-sm font-medium">Available times</p>

  <div className="mt-3 flex flex-wrap gap-3">
    {["09:00 AM", "10:00 AM", "11:30 AM", "02:00 PM"].map((time) => (
      <button
        key={time}
        type="button"
        onClick={() => setSelectedTime(time)}
        className={`rounded-lg border px-4 py-2.5 text-sm font-medium ${
          selectedTime === time
            ? "border-[var(--brand)] bg-emerald-50 text-[var(--brand-deep)]"
            : "border-[var(--line)] bg-white"
        }`}
      >
        {time}
      </button>
    ))}
  </div>
</div>
<button
  type="button"
  onClick={() => setConfirmed(true)}
  disabled={!selectedDate || !selectedTime}
  className="mt-8 w-full rounded-lg bg-[var(--brand)] px-4 py-3 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
>
  Confirm Appointment
</button>
        </div>
      </div>
    </main>
  );
}