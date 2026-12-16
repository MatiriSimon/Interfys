"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronDown, Code2, Menu, X } from "lucide-react";
import { GooglePlayIcon } from "./SocialIcons";

const webAppUrl = "https://fundraising-web-placeholder.com"; // TODO: Replace with the live fundraising web app URL.
const playStoreUrl =
  "https://play.google.com/store/apps/details?id=com.interface.fundraising"; // TODO: Replace with the published Play Store listing.

const links = [
  ["Home", "#home"],
  ["Services", "#services"],
  ["Location", "#location"],
  ["Contact", "#contact"],
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [appsOpen, setAppsOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
    setAppsOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        <a
          href="#home"
          onClick={closeMenu}
          className="flex shrink-0 items-center gap-2.5"
          aria-label="Interface Web and Mobile Developers home"
        >
          <span className="flex size-10 items-center justify-center rounded-xl bg-cyan-500 text-white shadow-lg shadow-cyan-500/20">
            <Code2 size={21} strokeWidth={2.2} />
          </span>
          <span className="text-xl font-bold tracking-tight text-slate-900">
            interf<span className="text-cyan-600">ace</span>
            <span className="mt-0.5 hidden text-[10px] font-medium uppercase tracking-[0.16em] text-slate-500 sm:block">
              Web &amp; Mobile Developers
            </span>
          </span>
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-8 lg:flex">
          {links.slice(0, 2).map(([label, href]) => (
            <a
              key={label}
              href={href}
              className="text-sm font-semibold text-slate-600 transition-colors hover:text-cyan-700"
            >
              {label}
            </a>
          ))}
          <details className="group relative">
            <summary className="flex cursor-pointer list-none items-center gap-1.5 text-sm font-semibold text-slate-600 transition-colors hover:text-cyan-700 [&::-webkit-details-marker]:hidden">
              Apps
              <ChevronDown
                size={15}
                className="transition-transform group-open:rotate-180"
              />
            </summary>
            <div className="absolute left-1/2 top-full mt-4 w-72 -translate-x-1/2 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-900/10">
              <a
                href={webAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-slate-50"
              >
                <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg bg-cyan-50 text-cyan-700">
                  <Code2 size={18} />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-slate-900">
                    Fundraising Web App
                  </span>
                  <span className="mt-1 block text-xs text-slate-500">
                    Run campaigns online
                  </span>
                </span>
                <ArrowUpRight size={15} className="ml-auto text-slate-400" />
              </a>
              <a
                href={playStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-slate-50"
              >
                <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                  <GooglePlayIcon className="size-[18px]" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-slate-900">
                    Fundraising Mobile App
                  </span>
                  <span className="mt-1 block text-xs text-slate-500">
                    Take campaigns on the go
                  </span>
                </span>
                <ArrowUpRight size={15} className="ml-auto text-slate-400" />
              </a>
            </div>
          </details>
          {links.slice(2).map(([label, href]) => (
            <a
              key={label}
              href={href}
              className="text-sm font-semibold text-slate-600 transition-colors hover:text-cyan-700"
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="https://wa.me/254725673734"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-emerald-500 px-3 text-sm font-bold text-white transition-colors hover:bg-emerald-600 sm:px-4"
          >
            <span className="hidden sm:inline">Chat on WhatsApp</span>
            <span className="sm:hidden">WhatsApp</span>
            <ArrowUpRight size={16} />
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="flex size-10 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition-colors hover:bg-slate-50 lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-slate-100 bg-white px-5 py-4 shadow-lg lg:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {links.slice(0, 2).map(([label, href]) => (
              <a
                key={label}
                href={href}
                onClick={closeMenu}
                className="rounded-lg px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                {label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => setAppsOpen((open) => !open)}
              className="flex items-center justify-between rounded-lg px-3 py-3 text-left text-sm font-semibold text-slate-700 hover:bg-slate-50"
              aria-expanded={appsOpen}
            >
              Apps
              <ChevronDown
                size={16}
                className={`transition-transform ${appsOpen ? "rotate-180" : ""}`}
              />
            </button>
            {appsOpen && (
              <div className="ml-3 flex flex-col border-l border-slate-200 pl-3">
                <a
                  href={webAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMenu}
                  className="rounded-lg px-3 py-3 text-sm text-slate-600 hover:bg-slate-50"
                >
                  Fundraising Web App
                </a>
                <a
                  href={playStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMenu}
                  className="flex items-center gap-2 rounded-lg px-3 py-3 text-sm text-slate-600 hover:bg-slate-50"
                >
                  <GooglePlayIcon className="size-4" />
                  Fundraising Mobile App
                </a>
              </div>
            )}
            {links.slice(2).map(([label, href]) => (
              <a
                key={label}
                href={href}
                onClick={closeMenu}
                className="rounded-lg px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                {label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
