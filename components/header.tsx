"use client";

import { useState } from "react";
import { BatteryCharging, Menu, Phone, SunMedium, X, Zap } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-navy-950/92 text-surface shadow-[0_18px_60px_-42px_oklch(18%_0.035_253_/_0.95)] backdrop-blur-md">
      <div className="section-shell flex min-h-[var(--header-height)] items-center justify-between gap-4">
        <a
          href="#home"
          className="flex shrink-0 items-center gap-3"
          aria-label={`${siteConfig.company.name} home`}
        >
          <span className="grid size-11 place-items-center rounded-md bg-solar-400 text-navy-950 shadow-glow">
            <SunMedium className="size-6" aria-hidden="true" />
          </span>
          <span className="leading-tight">
            <span className="block text-lg font-black tracking-tight">
              {siteConfig.company.name}
            </span>
            <span className="hidden text-xs font-semibold text-solar-300 sm:block">
              {siteConfig.company.tagline}
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {siteConfig.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm font-semibold text-surface/82 transition hover:bg-white/8 hover:text-solar-300"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={siteConfig.company.phoneHref}
            className="inline-flex items-center gap-2 rounded-md border border-white/12 px-4 py-2 text-sm font-bold text-surface transition hover:border-solar-300/60 hover:text-solar-300"
          >
            <Phone className="size-4" aria-hidden="true" />
            Call
          </a>
          <a
            href="#quote"
            className="inline-flex items-center gap-2 rounded-md bg-solar-400 px-5 py-2.5 text-sm font-black text-navy-950 shadow-glow transition hover:bg-solar-300"
          >
            Get Free Quote
            <Zap className="size-4" aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          className="grid size-11 place-items-center rounded-md border border-white/14 text-surface lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-white/10 bg-navy-950 px-4 pb-5 pt-3 lg:hidden">
          <nav className="mx-auto grid max-w-7xl gap-1" aria-label="Mobile navigation">
            {siteConfig.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-md px-3 py-3 text-sm font-bold text-surface/86 hover:bg-white/8"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#quote"
              onClick={() => setOpen(false)}
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-md bg-solar-400 px-5 py-3 text-sm font-black text-navy-950"
            >
              <BatteryCharging className="size-4" aria-hidden="true" />
              Get Free Quote
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
