import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";

type StandaloneAuthPageProps = {
  headline: string;
  description: string;
  children: ReactNode;
};

export default function StandaloneAuthPage({
  headline,
  description,
  children,
}: StandaloneAuthPageProps) {
  return (
    <main className="min-h-screen bg-white lg:grid lg:grid-cols-[60%_40%]">
      <section className="relative isolate flex min-h-[250px] flex-col overflow-hidden bg-gradient-to-br from-[#1f7a8c] via-[#1d7181] to-[#164e5c] px-6 py-6 text-white sm:min-h-[280px] sm:px-10 sm:py-8 lg:min-h-screen lg:px-12 lg:py-11 xl:px-16">
        <div aria-hidden className="auth-brand-grid absolute inset-0 opacity-30" />
        <div
          aria-hidden
          className="absolute -right-48 -top-48 h-[34rem] w-[34rem] rounded-full border border-white/15"
        />
        <div
          aria-hidden
          className="absolute -right-20 -top-20 h-[22rem] w-[22rem] rounded-full border border-white/10"
        />
        <div
          aria-hidden
          className="absolute -bottom-56 right-[8%] h-[34rem] w-64 rotate-[38deg] rounded-full border border-white/10"
        />
        <div
          aria-hidden
          className="absolute bottom-12 right-[15%] hidden h-20 w-20 rotate-12 rounded-2xl border border-white/20 lg:block"
        />

        <Link
          href="/"
          className="relative z-10 inline-flex w-fit items-center rounded-md focus-visible:outline-white"
          aria-label="FaultLine home"
        >
          <Image
            src="/logo-light.svg"
            alt="FaultLine"
            width={150}
            height={54}
            priority
            className="h-10 w-auto sm:h-12"
          />
        </Link>

        <div className="relative z-10 mt-7 max-w-xl sm:mt-9 lg:my-auto lg:py-16">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/75 sm:mb-5 sm:text-xs">
            Nepal · community-powered updates
          </p>
          <h2 className="max-w-lg text-[2rem] font-semibold leading-[1.12] tracking-[-0.035em] sm:text-4xl lg:text-5xl xl:text-[3.5rem]">
            {headline}
          </h2>
          <p className="mt-3 max-w-md text-sm leading-6 text-white/80 sm:mt-5 sm:text-base sm:leading-7">
            {description}
          </p>
        </div>

        <p className="relative z-10 mt-7 hidden text-xs tracking-wide text-white/60 lg:block">
          Power · Water · Connectivity
        </p>
      </section>

      <section className="grid min-h-[calc(100dvh-250px)] place-items-center bg-white px-5 py-10 sm:min-h-[calc(100dvh-280px)] sm:px-10 lg:min-h-screen lg:px-10 xl:px-14">
        <div className="w-full max-w-[430px]">{children}</div>
      </section>
    </main>
  );
}
