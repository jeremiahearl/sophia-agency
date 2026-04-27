"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ease } from "@/lib/tokens";

export function SignInForm() {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Demo only — pretend to authenticate, then reset.
    setTimeout(() => {
      setLoading(false);
    }, 1400);
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: ease.outExpo, delay: 0.1 }}
      onSubmit={onSubmit}
      className="flex flex-col gap-5"
    >
      <div>
        <label
          htmlFor="email"
          className="mb-2 block text-2xs font-mono uppercase tracking-[0.16em] text-ink-tertiary"
        >
          Email
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@agency.com"
          className="w-full rounded-lg border border-hairline bg-obsidian/60 px-3 py-2.5 text-sm text-ink-primary placeholder:text-ink-tertiary focus:border-hairline-strong focus:outline-none"
        />
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <label
            htmlFor="password"
            className="block text-2xs font-mono uppercase tracking-[0.16em] text-ink-tertiary"
          >
            Password
          </label>
          <a
            href="#"
            className="text-2xs text-ink-tertiary underline-offset-4 hover:text-ink-secondary hover:underline"
          >
            Forgot password?
          </a>
        </div>
        <input
          id="password"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
          className="w-full rounded-lg border border-hairline bg-obsidian/60 px-3 py-2.5 text-sm text-ink-primary placeholder:text-ink-tertiary focus:border-hairline-strong focus:outline-none"
        />
      </div>

      <Button
        type="submit"
        size="md"
        disabled={loading || !email || !password}
        className="mt-2 w-full justify-center"
      >
        {loading ? (
          <>
            <Loader2 size={14} className="animate-spin" aria-hidden /> Signing in…
          </>
        ) : (
          <>
            Sign in
            <ArrowRight size={14} aria-hidden />
          </>
        )}
      </Button>
    </motion.form>
  );
}
