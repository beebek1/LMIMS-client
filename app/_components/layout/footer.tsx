"use client";

import { useState } from "react";
import { FaFacebook, FaLinkedin, FaTwitter } from "react-icons/fa";

const LINKS = ["About us", "Live Maps", "Incidents", "History", "Blog"];

export default function Footer() {
  const [done, setDone] = useState(false);

  return (
    <footer className="mx-4 rounded-t-[40px] bg-[#1B1A24] px-6 py-12 text-white md:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-8">
          <img src="/logo-light.svg" alt="FaultLine" className="h-20 w-auto" />
          <div className="flex flex-wrap gap-8">
            {LINKS.map((l) => (
              <a key={l} href="#" className="underline">{l}</a>
            ))}
          </div>
          <div className="flex gap-4 text-2xl">
            <a href="#" aria-label="LinkedIn"><FaLinkedin /></a>
            <a href="#" aria-label="Facebook"><FaFacebook /></a>
            <a href="#" aria-label="Twitter"><FaTwitter /></a>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-8 md:flex-row">
          <address className="space-y-3 not-italic">
            <span className="rounded-md bg-[#8DC1CC] px-2 py-1 text-[#1B1A24]">Contact us:</span>
            <p>Email: info@faultline.com</p>
            <p>Phone: 091732874</p>
            <p>
              Address: Dillibajar kathmandu
              <br />
              white building opposite of softwarica college
            </p>
          </address>

          <form
            className="flex flex-col gap-4 self-start rounded-2xl bg-white/10 p-8 sm:flex-row"
            onSubmit={(e) => {
              e.preventDefault();
              setDone(true);
            }}
          >
            <input type="email" required placeholder="Email" aria-label="Email" className="rounded-lg border border-white bg-transparent px-5 py-3" />
            <button
              type="submit"
              className="cursor-pointer rounded-lg bg-[#8DC1CC] px-6 py-3 font-semibold text-[#1B1A24] transition duration-200 hover:-translate-y-0.5 hover:bg-[#a4d2d9] active:translate-y-0 active:scale-[0.99]"
            >
              {done ? "Subscribed ✓" : "Subscribe to alerts"}
            </button>
          </form>
        </div>

        <div className="mt-12 flex flex-wrap gap-10 border-t border-white/20 pt-8 text-sm">
          <span>© 2023 faultline. All Rights Reserved.</span>
          <a href="#" className="underline">Privacy Policy</a>
        </div>
      </div>
    </footer>
  );
}