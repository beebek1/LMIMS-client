"use client";

import { useState } from "react";
import { FiMinus, FiPlus } from "react-icons/fi";

// Steps 2-4 were closed in the Figma design, so their text is a draft.
const STEPS = [
  { title: "Spot the Disruption", text: "Users report electricity or internet outages, while public information sources can provide additional signals about potential disruptions." },
  { title: "Connect the Signals", text: "Reports from the same area and time are grouped together into a single incident." },
  { title: "Verify the Situation", text: "People nearby confirm or dispute the incident, so you can see how reliable it is." },
  { title: "Track What Happens Next", text: "Follow updates on the timeline until the service is restored." },
];

export default function Process() {
  const [active, setActive] = useState(0);

  return (
    <section className="py-20">
      <div className="mb-10 flex flex-wrap items-center gap-8">
        <h2 className="rounded-md bg-[#8DC1CC] px-2 text-4xl font-semibold">Our Working Process</h2>
        <p className="max-w-xs">Step-by-Step Guide to Achieving Your Business Goals</p>
      </div>

      <div className="space-y-6">
        {STEPS.map((step, i) => {
          const isOpen = active === i;
          return (
            <div key={step.title} className={`rounded-[36px] border border-b-[6px] border-[#1B1A24] ${isOpen ? "bg-[#8DC1CC]" : "bg-[#F3F3F3]"}`}>
              <button onClick={() => setActive(isOpen ? -1 : i)} aria-expanded={isOpen} className="flex w-full items-center gap-6 px-6 py-7 text-left md:px-12">
                <span className="text-5xl font-semibold">0{i + 1}</span>
                <span className="flex-1 text-2xl font-semibold">{step.title}</span>
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#1B1A24] bg-[#F3F3F3] text-xl">
                  {isOpen ? <FiMinus /> : <FiPlus />}
                </span>
              </button>
              {isOpen && <p className="mx-6 border-t border-[#1B1A24] py-7 md:mx-12">{step.text}</p>}
            </div>
          );
        })}
      </div>
    </section>
  );
}