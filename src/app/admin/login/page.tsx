"use client";

import { FormEvent, Suspense, useState } from "react";
import { signIn } from "next-auth/react";
import { useSearchParams } from "next/navigation";

function LoginForm() {
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/admin";
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setPending(true);
    const form = new FormData(event.currentTarget);
    const result = await signIn("credentials", {
      email: form.get("email"),
      password: form.get("password"),
      callbackUrl,
      redirect: false,
    });
    setPending(false);
    if (result?.error) setError("Those credentials did not match. Please try again.");
    else window.location.assign(result?.url || "/admin");
  }

  return (
    <main className="admin-login min-h-screen px-5 py-12 flex items-center justify-center">
      <section className="w-full max-w-md">
        <a href="/" className="text-xs uppercase tracking-[.25em] text-stone">Bhim Pal <span className="mx-2">/</span> Portfolio</a>
        <div className="mt-10 border border-[#ded5c8] bg-[#faf8f3] p-8 sm:p-10 shadow-sm">
          <p className="text-[10px] uppercase tracking-[.28em] text-terracotta">Private workspace</p>
          <h1 className="mt-3 font-display text-4xl">Admin sign in</h1>
          <p className="mt-2 text-sm leading-6 text-stone">Sign in to manage portfolio enquiries.</p>
          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <label className="block text-xs uppercase tracking-widest text-stone">Email
              <input required autoComplete="username" name="email" type="email" className="admin-input mt-2" />
            </label>
            <label className="block text-xs uppercase tracking-widest text-stone">Password
              <input required autoComplete="current-password" name="password" type="password" className="admin-input mt-2" />
            </label>
            {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
            <button disabled={pending} className="w-full bg-charcoal px-5 py-3 text-xs uppercase tracking-[.2em] text-ivory transition hover:bg-terracotta disabled:opacity-60">
              {pending ? "Signing in…" : "Sign in"}
            </button>
          </form>
          <a href="/" className="mt-7 inline-block text-xs text-stone hover:text-charcoal">← Back to portfolio</a>
        </div>
      </section>
    </main>
  );
}

export default function AdminLoginPage() {
  return <Suspense fallback={<main className="admin-login min-h-screen" />}><LoginForm /></Suspense>;
}
