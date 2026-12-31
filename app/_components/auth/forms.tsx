"use client";

import { useState, type InputHTMLAttributes, type ReactNode } from "react";
import Link from "next/link";
import {
  useForm,
  type UseFormRegisterReturn,
} from "react-hook-form";
import {
  FiEye,
  FiEyeOff,
  FiLock,
  FiMail,
  FiMapPin,
} from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import {
  AREAS,
  classValidatorResolver,
  ForgotPasswordPayload,
  LoginPayload,
  SignupPayload,
} from "./validation";

type AuthPanelProps = {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
};

function AuthPanel({ eyebrow, title, description, children }: AuthPanelProps) {
  return (
    <section className="mx-auto w-full">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1f7a8c]">
        {eyebrow}
      </p>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-[28px]">
        {title}
      </h1>
      <p className="mt-2 text-sm leading-6 text-slate-500">{description}</p>
      {children}
    </section>
  );
}

type AuthInputProps = InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  label: string;
  icon: ReactNode;
  error?: string;
  trailing?: ReactNode;
  registration?: UseFormRegisterReturn;
};

function AuthInput({
  id,
  label,
  icon,
  error,
  trailing,
  registration,
  ...inputProps
}: AuthInputProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-slate-700">
        {label}
      </label>
      <div
        className={`flex min-h-12 items-center gap-3 rounded-xl border border-slate-200 bg-white px-3.5 transition focus-within:border-[#1f7a8c] focus-within:ring-4 focus-within:ring-[#1f7a8c]/10 ${
          error ? "border-red-400 focus-within:border-red-500 focus-within:ring-red-100" : ""
        }`}
      >
        <span aria-hidden className="shrink-0 text-[18px] text-slate-400">
          {icon}
        </span>
        <input
          id={id}
          {...registration}
          {...inputProps}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className="h-11 min-w-0 flex-1 bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
        />
        {trailing}
      </div>
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

type AuthSelectProps = {
  id: string;
  error?: string;
  registration: UseFormRegisterReturn;
};

function AuthSelect({ id, error, registration }: AuthSelectProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-slate-700">
        Nearby area
      </label>
      <div
        className={`flex min-h-12 items-center gap-3 rounded-xl border border-slate-200 bg-white px-3.5 transition focus-within:border-[#1f7a8c] focus-within:ring-4 focus-within:ring-[#1f7a8c]/10 ${
          error ? "border-red-400 focus-within:border-red-500 focus-within:ring-red-100" : ""
        }`}
      >
        <FiMapPin aria-hidden className="shrink-0 text-[18px] text-slate-400" />
        <select
          id={id}
          {...registration}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className="h-11 min-w-0 flex-1 cursor-pointer appearance-none bg-transparent text-sm text-slate-700 outline-none"
          defaultValue=""
        >
          <option value="" disabled>
            Choose your area
          </option>
          {AREAS.map((area) => (
            <option key={area} value={area}>
              {area}
            </option>
          ))}
        </select>
      </div>
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

function VisibilityButton({
  visible,
  onToggle,
}: {
  visible: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={visible ? "Hide password" : "Show password"}
      aria-pressed={visible}
      className="grid h-9 w-9 cursor-pointer place-items-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-[#1f7a8c] focus-visible:outline-[#1f7a8c]"
    >
      {visible ? <FiEyeOff aria-hidden /> : <FiEye aria-hidden />}
    </button>
  );
}

type LoginValues = {
  email: string;
  password: string;
  rememberMe: boolean;
};

export function LoginForm() {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: classValidatorResolver<LoginValues>(LoginPayload),
    defaultValues: { email: "", password: "", rememberMe: false },
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  return (
    <AuthPanel
      eyebrow="Welcome back"
      title="Sign in"
      description="See what’s happening around your neighborhood."
    >
      <form noValidate onSubmit={handleSubmit(() => alert("Ready to send to backend"))} className="mt-6 space-y-4">
        <AuthInput
          id="login-email"
          type="email"
          label="Email address"
          placeholder="you@example.com"
          autoComplete="email"
          icon={<FiMail />}
          error={errors.email?.message}
          registration={register("email")}
        />
        <AuthInput
          id="login-password"
          type={passwordVisible ? "text" : "password"}
          label="Password"
          placeholder="Enter your password"
          autoComplete="current-password"
          icon={<FiLock />}
          error={errors.password?.message}
          registration={register("password")}
          trailing={
            <VisibilityButton
              visible={passwordVisible}
              onToggle={() => setPasswordVisible((visible) => !visible)}
            />
          }
        />

        <div className="flex items-center justify-between gap-3 pt-0.5 text-sm">
          <label className="inline-flex cursor-pointer items-center gap-2 text-slate-600">
            <input
              type="checkbox"
              {...register("rememberMe")}
              className="h-4 w-4 cursor-pointer rounded border-slate-300 accent-[#1f7a8c] focus-visible:outline-[#1f7a8c]"
            />
            Remember me
          </label>
          <Link
            href="/forget-password"
            className="font-semibold text-[#1f7a8c] transition-colors hover:text-[#155d6b]"
          >
            Forgot password?
          </Link>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="min-h-12 w-full cursor-pointer rounded-xl bg-[#1f7a8c] px-4 font-semibold text-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-[#196b7b] hover:shadow-md active:translate-y-0 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
        >
          Sign in
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-500">
        New to FaultLine?{" "}
        <Link href="/register" className="font-semibold text-[#1f7a8c] hover:underline">
          Sign up
        </Link>
      </p>
    </AuthPanel>
  );
}

type SignupValues = {
  email: string;
  password: string;
  confirmPassword: string;
  area: string;
};

export function SignupForm() {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupValues>({
    resolver: classValidatorResolver<SignupValues>(SignupPayload),
    defaultValues: { email: "", password: "", confirmPassword: "", area: "" },
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  return (
    <AuthPanel
      eyebrow="Join the community"
      title="Sign up"
      description="Get verified local outage updates and share what you see."
    >
      <form noValidate onSubmit={handleSubmit(() => alert("Ready to send to backend"))} className="mt-6 space-y-4">
        <AuthInput
          id="signup-email"
          type="email"
          label="Email address"
          placeholder="you@example.com"
          autoComplete="email"
          icon={<FiMail />}
          error={errors.email?.message}
          registration={register("email")}
        />
        <AuthInput
          id="signup-password"
          type={passwordVisible ? "text" : "password"}
          label="Password"
          placeholder="At least 8 characters"
          autoComplete="new-password"
          icon={<FiLock />}
          error={errors.password?.message}
          registration={register("password")}
          trailing={
            <VisibilityButton
              visible={passwordVisible}
              onToggle={() => setPasswordVisible((visible) => !visible)}
            />
          }
        />
        <AuthInput
          id="signup-confirm-password"
          type={passwordVisible ? "text" : "password"}
          label="Confirm password"
          placeholder="Enter your password again"
          autoComplete="new-password"
          icon={<FiLock />}
          error={errors.confirmPassword?.message}
          registration={register("confirmPassword")}
        />
        <AuthSelect
          id="signup-area"
          registration={register("area")}
          error={errors.area?.message}
        />

        <button
          type="submit"
          disabled={isSubmitting}
          className="min-h-12 w-full cursor-pointer rounded-xl bg-[#1f7a8c] px-4 font-semibold text-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-[#196b7b] hover:shadow-md active:translate-y-0 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
        >
          Sign up
        </button>
      </form>

      <div className="my-4 flex items-center gap-3 text-xs text-slate-400">
        <span className="h-px flex-1 bg-slate-200" />
        OR
        <span className="h-px flex-1 bg-slate-200" />
      </div>

      <button
        type="button"
        onClick={() => alert("Ready to send to backend")}
        className="flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 active:scale-[0.99]"
      >
        <FcGoogle aria-hidden className="text-lg" />
        Continue with Google
      </button>

      <p className="mt-6 text-center text-sm text-slate-500">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-[#1f7a8c] hover:underline">
          Sign in
        </Link>
      </p>
    </AuthPanel>
  );
}

type ForgotValues = { email: string };

export function ForgotPasswordForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotValues>({
    resolver: classValidatorResolver<ForgotValues>(ForgotPasswordPayload),
    defaultValues: { email: "" },
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  return (
    <AuthPanel
      eyebrow="Account recovery"
      title="Reset your password"
      description="Enter the email address linked to your account. We’ll send you a link to reset it."
    >
      <form noValidate onSubmit={handleSubmit(() => alert("Ready to send to backend"))} className="mt-6 space-y-5">
        <AuthInput
          id="forgot-email"
          type="email"
          label="Email address"
          placeholder="you@example.com"
          autoComplete="email"
          icon={<FiMail />}
          error={errors.email?.message}
          registration={register("email")}
        />
        <button
          type="submit"
          disabled={isSubmitting}
          className="min-h-12 w-full cursor-pointer rounded-xl bg-[#1f7a8c] px-4 font-semibold text-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-[#196b7b] hover:shadow-md active:translate-y-0 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
        >
          Send reset link
        </button>
      </form>

      <p className="mt-6 text-center text-sm">
        <Link href="/login" className="font-semibold text-[#1f7a8c] hover:underline">
          Back to sign in
        </Link>
      </p>
    </AuthPanel>
  );
}
