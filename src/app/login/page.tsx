"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  return (
    <main className="min-h-screen flex items-center justify-center bg-stone-50 px-4">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-sm">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-3 grid size-12 place-items-center rounded-xl bg-[var(--brand)] font-serif text-xl text-white">
            S
          </div>

          <h1 className="text-2xl font-semibold">Welcome to Schedula</h1>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Login to continue
          </p>
        </div>

        <form
  className="space-y-5"
  onSubmit={(e) => {
    e.preventDefault();

    if (!email) {
      setError("Email is required");
      return;
    }
    if (!email.includes("@")) {
      setError("Please enter a valid email");
      return;
    }

    if (!password) {
      setError("Password is required");
      return;
    }

    setError("");
    router.push("/");
  }}
>   {error && (
  <p className="mb-4 text-sm text-red-600" role="alert">
    {error}
  </p>
)}
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium"
            >
              Email
            </label>

            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full rounded-lg border border-[var(--line)] px-4 py-3 outline-none focus:border-[var(--brand)]"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-medium"
            >
              Password
            </label>

            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full rounded-lg border border-[var(--line)] px-4 py-3 outline-none focus:border-[var(--brand)]"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-[var(--brand)] px-4 py-3 font-semibold text-white hover:bg-[var(--brand-deep)]"
          >
            Login
          </button>
        </form>
      </div>
    </main>
  );
}