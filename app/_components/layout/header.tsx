"use client";

import Link from "next/link";
import { useState } from "react";
import { FiArrowRight, FiMenu, FiX } from "react-icons/fi";

const LINKS = ["Live Map", "Timeline", "Blog", "About"];

export default function Header() {
  const [banner, setBanner] = useState(true);
  const [closingBanner, setClosingBanner] = useState(false);
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#f3f1eb]/95 text-[#1B1A24] backdrop-blur-md">
      {banner && (
        <div
          onAnimationEnd={() => {
            if (closingBanner) setBanner(false);
          }}
          className={`relative bg-[#356672] px-12 py-3 text-center text-sm text-white ${
            closingBanner ? "announcement--closing" : ""
          }`}
        >
          <p>
            Electricity disruption reported in <strong>Tarkeshwor.</strong>{" "}
            <a href="#" className="ml-2 inline-flex items-center gap-1 text-[#F0C977] transition-colors hover:text-white">
              View Incident <FiArrowRight aria-hidden />
            </a>
          </p>
          <button
            type="button"
            onClick={() => setClosingBanner(true)}
            aria-label="Close announcement"
            className="absolute right-4 top-4 cursor-pointer transition-transform duration-200 hover:rotate-90 active:scale-90"
          >
            <FiX />
          </button>
        </div>
      )}

      <div className="border-b border-gray-200">
        <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-3">
          <Link href="/">
            <img src="/logo.svg" alt="FaultLine" className="h-16 w-auto" />
          </Link>

          <button
            type="button"
            className="cursor-pointer text-2xl transition-transform duration-200 hover:scale-110 active:scale-90 md:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
            aria-expanded={open}
          >
            {open ? <FiX /> : <FiMenu />}
          </button>

          <div className={`${open ? "flex" : "hidden"} w-full flex-col gap-4 md:flex md:w-auto md:flex-row md:items-center md:gap-8`}>
            {LINKS.map((label) => (
              <a key={label} href="#" onClick={() => setOpen(false)} className="transition-colors hover:text-[#356672]">
                {label}
              </a>
            ))}
            <Link href="/login" onClick={() => setOpen(false)} className="transition-colors hover:text-[#356672]">
              Sign in
            </Link>
            <Link href="/login" onClick={() => setOpen(false)} className="rounded-lg border border-[#1B1A24] px-6 py-3 text-center font-semibold transition duration-200 hover:-translate-y-0.5 hover:bg-[#1B1A24] hover:text-white active:translate-y-0">
              Report Outage
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}