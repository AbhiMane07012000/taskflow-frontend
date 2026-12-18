"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, KeyRound, LoaderCircle, ShieldCheck, Workflow } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/components/auth-provider";
import { getApiErrorMessage } from "@/lib/api-error";
import { getCurrentUser, loginUser, registerUser } from "@/lib/auth";
import { setAccessToken } from "@/lib/token-store";
import type { LoginRequest, RegisterRequest } from "@/types/auth";

interface AuthFormProps {
  mode: "login" | "register";
  logoutWarning?: boolean;
}

export function AuthForm({ mode, logoutWarning = false }: AuthFormProps) {
  const isRegister = mode === "register";
  const { login } = useAuth();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isRegistered, setIsRegistered] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");

    try {
      if (isRegister) {
        const payload: RegisterRequest = {
          username: String(formData.get("username") ?? "").trim(),
          email,
          password,
          role: "USER",
        };
        await registerUser(payload);
        setIsRegistered(true);
        return;
      }

      const payload: LoginRequest = { email, password };
      const { accessToken } = await loginUser(payload);
      const { user } = await getCurrentUser(accessToken);
      setAccessToken(accessToken);
      login(user, accessToken);
      router.replace("/dashboard");
    } catch (error) {
      setErrorMessage(getApiErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  }

  if (isRegistered) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-muted/40 p-4">
        <section className="w-full max-w-md rounded-2xl border bg-card p-8 shadow-sm sm:p-10" aria-labelledby="registered-title">
          <div className="mb-7 flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <ShieldCheck aria-hidden="true" />
          </div>
          <p className="text-sm font-semibold text-muted-foreground">TASKFLOW ACCOUNT</p>
          <h1 id="registered-title" className="mt-2 text-2xl font-semibold tracking-tight">You&apos;re on your way.</h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Your account has been created. Sign in to open your workspace.</p>
          <Button className="mt-8 h-11 w-full" render={<Link href="/login" />}>Continue to sign in <ArrowRight data-icon="inline-end" /></Button>
        </section>
      </main>
    );
  }

  return (
    <main className="grid min-h-screen bg-background lg:grid-cols-[minmax(0,1fr)_minmax(360px,0.82fr)]">
      <section className="hidden min-h-screen flex-col justify-between bg-primary px-6 py-8 text-primary-foreground sm:px-10 lg:flex lg:px-14 lg:py-12" aria-label="TaskFlow introduction">
        <Link href="/" className="flex w-fit items-center gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <span className="flex size-10 items-center justify-center rounded-xl border border-primary-foreground/20"><Workflow aria-hidden="true" /></span>
          <span className="text-lg font-semibold tracking-tight">TaskFlow</span>
        </Link>
        <div className="my-16 max-w-xl lg:my-0">
          <div className="mb-8 flex size-14 items-center justify-center rounded-2xl border border-primary-foreground/20 bg-primary-foreground/10"><KeyRound aria-hidden="true" /></div>
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-primary-foreground/70">A clearer way to work</p>
          <h2 className="mt-4 text-4xl font-semibold leading-tight tracking-tight text-balance sm:text-5xl">Make room for the work that matters.</h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-primary-foreground/75">Bring projects, tasks, and teammates together in one calm, focused workspace.</p>
        </div>
        <p className="text-sm text-primary-foreground/65">Plan clearly. Move forward together.</p>
      </section>

      <section className="flex min-h-screen items-center justify-center px-5 py-12 sm:px-10" aria-labelledby="auth-title">
        <div className="w-full max-w-md">
          <div className="mb-8 lg:hidden">
            <Link href="/" className="flex w-fit items-center gap-2 font-semibold"><Workflow aria-hidden="true" />TaskFlow</Link>
          </div>
          <div className="mb-8">
            <p className="text-sm font-semibold text-muted-foreground">TASKFLOW WORKSPACE</p>
            <h1 id="auth-title" className="mt-3 text-3xl font-semibold tracking-tight">{isRegister ? "Create your account" : "Welcome back"}</h1>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{isRegister ? "Set up your account to get your projects moving." : "Sign in to pick up where your team left off."}</p>
          </div>

          {logoutWarning && (
            <p role="status" className="mb-5 rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2.5 text-sm text-destructive">
              You have been signed out on this device, but the server could not confirm revocation. Reconnect and sign in again to verify the session status.
            </p>
          )}

          <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
            {isRegister && (
              <div className="flex flex-col gap-2">
                <label htmlFor="username" className="text-sm font-medium">Name</label>
                <Input id="username" name="username" autoComplete="name" placeholder="Your name" required minLength={2} maxLength={80} className="h-11" />
              </div>
            )}
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-sm font-medium">Email address</label>
              <Input id="email" name="email" type="email" autoComplete="email" placeholder="you@company.com" required maxLength={254} className="h-11" />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="password" className="text-sm font-medium">Password</label>
              <Input id="password" name="password" type="password" autoComplete={isRegister ? "new-password" : "current-password"} placeholder="Enter your password" required maxLength={128} className="h-11" />
            </div>

            {errorMessage && <p role="alert" className="rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2.5 text-sm text-destructive">{errorMessage}</p>}

            <Button type="submit" disabled={isSubmitting} className="h-11 w-full">
              {isSubmitting ? <LoaderCircle className="animate-spin" aria-hidden="true" /> : null}
              {isSubmitting ? (isRegister ? "Creating account…" : "Signing in…") : (isRegister ? "Create account" : "Sign in")}
              {!isSubmitting && <ArrowRight data-icon="inline-end" />}
            </Button>
          </form>

          <p className="mt-7 text-center text-sm text-muted-foreground">
            {isRegister ? "Already have an account? " : "New to TaskFlow? "}
            <Link className="font-semibold text-foreground underline-offset-4 hover:underline" href={isRegister ? "/login" : "/register"}>
              {isRegister ? "Sign in" : "Create an account"}
            </Link>
          </p>
          <p className="mt-8 text-center text-xs text-muted-foreground">Protected with secure, server-managed sessions.</p>
        </div>
      </section>
    </main>
  );
}
