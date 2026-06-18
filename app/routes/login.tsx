import { useState } from "react";
import { redirect, useNavigate } from "react-router";
import { getUser, login } from "~/lib/auth";

export async function clientLoader() {
  if (getUser()) throw redirect("/");
  return null;
}

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const result = login(email);
    if ("error" in result) {
      setError(result.error);
      return;
    }
    navigate("/");
  }

  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col justify-center px-6">
      <div className="mb-10 text-center">
        <div className="text-6xl">🎯</div>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-gray-900">
          Rooftop Bets
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          Predict company outcomes. Stake play-tokens. Bragging rights only.
        </p>
      </div>

      <form
        onSubmit={submit}
        className="space-y-3 border border-white/60 bg-white/70 p-6 shadow-xl backdrop-blur-md"
      >
        <label className="block text-xs font-semibold uppercase tracking-widest text-gray-500">
          Work email
        </label>
        <input
          type="email"
          inputMode="email"
          autoCapitalize="none"
          autoComplete="email"
          placeholder="you@rooftop.my"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setError(null);
          }}
          className="w-full border border-gray-300 bg-white px-4 py-3.5 text-base outline-none focus:border-amber-400"
        />
        {error && (
          <p className="bg-red-50 px-3 py-2 text-sm font-medium text-no">{error}</p>
        )}
        <button
          type="submit"
          className="w-full bg-gray-900 py-4 text-base font-bold text-white transition hover:bg-gray-800"
        >
          Sign in
        </button>
        <p className="pt-2 text-center text-xs text-gray-400">
          Only <span className="font-semibold">@rooftop.my</span> accounts allowed.
          You start with 🪙 100 tokens.
        </p>
      </form>
    </main>
  );
}
