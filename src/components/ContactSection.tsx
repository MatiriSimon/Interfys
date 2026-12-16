"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, Phone } from "lucide-react";
import {
  FacebookIcon,
  WhatsAppIcon,
  XIcon,
  YouTubeIcon,
} from "./SocialIcons";

const socialLinks = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/symon.matiry",
    icon: FacebookIcon,
    hover: "hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2]",
  },
  {
    name: "YouTube",
    // TODO: Replace with the actual YouTube channel URL.
    href: "https://www.youtube.com/@yourchannel",
    icon: YouTubeIcon,
    hover: "hover:bg-[#FF0000] hover:text-white hover:border-[#FF0000]",
  },
  {
    name: "X",
    // TODO: Replace with the actual X profile URL.
    href: "https://x.com/yourhandle",
    icon: XIcon,
    hover: "hover:bg-slate-900 hover:text-white hover:border-slate-900",
  },
];

export default function ContactSection() {
  const [copyStatus, setCopyStatus] = useState("");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText("matirisimon3@gmail.com");
      setCopyStatus("Email copied to clipboard.");
    } catch (error) {
      console.error("Unable to copy the email address.", error);
      setCopyStatus("Could not copy the email. You can select it above.");
    }
  }

  return (
    <section id="contact" className="bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-700">
            Direct connect
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Let&apos;s make your next idea{" "}
            <span className="text-cyan-700">happen.</span>
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-600">
            No forms. Just a real conversation about what you need and how we
            can help.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="relative isolate overflow-hidden rounded-[2rem] bg-emerald-500 p-7 text-white sm:p-10">
            <div
              aria-hidden="true"
              className="absolute -right-20 -top-20 -z-10 size-72 rounded-full border-[40px] border-white/10"
            />
            <div className="flex size-14 items-center justify-center rounded-2xl bg-white/15">
              <WhatsAppIcon className="size-7" />
            </div>
            <h3 className="mt-7 text-2xl font-bold sm:text-3xl">
              A good project starts with a hello.
            </h3>
            <p className="mt-3 max-w-md text-sm leading-6 text-emerald-50">
              Tell us what you&apos;re working on. We&apos;ll get back to you
              and explore the best way to bring it to life.
            </p>
            <a
              href="https://wa.me/254725673734?text=Hello%20Interface%20Developers,%20I%27d%20like%20to%20talk%20about%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-5 text-sm font-bold text-emerald-800 transition-all hover:-translate-y-0.5 hover:bg-emerald-50"
            >
              Message us on WhatsApp
              <ArrowUpRight size={17} />
            </a>
            <p className="mt-5 text-sm text-emerald-50">
              +254 725 673 734 <span className="mx-1.5">·</span> 0725673734
            </p>
          </div>

          <div className="flex flex-col justify-center rounded-[2rem] border border-slate-200 bg-slate-50 p-7 sm:p-10">
            <h3 className="text-lg font-bold text-slate-900">
              Prefer another way?
            </h3>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <a
                href="tel:+254725673734"
                className="flex min-h-14 items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition-colors hover:border-cyan-300 hover:text-cyan-800"
              >
                <Phone size={18} className="text-cyan-700" />
                Call us
              </a>
              <a
                href="mailto:matirisimon3@gmail.com"
                className="flex min-h-14 items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition-colors hover:border-cyan-300 hover:text-cyan-800"
              >
                <Mail size={18} className="text-cyan-700" />
                Send an email
              </a>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <span className="text-sm text-slate-600">
                matirisimon3@gmail.com
              </span>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-bold text-cyan-800 transition-colors hover:bg-cyan-50"
              >
                {copyStatus.startsWith("Email copied") ? (
                  <Check size={14} />
                ) : (
                  <Copy size={14} />
                )}
                Copy Email
              </button>
            </div>
            <p aria-live="polite" className="mt-1 min-h-5 text-xs text-slate-500">
              {copyStatus}
            </p>
            <div className="mt-5 border-t border-slate-200 pt-5">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
                Follow along
              </p>
              <div className="mt-3 flex gap-2.5">
                {socialLinks.map(({ name, href, icon: Icon, hover }) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit us on ${name}`}
                    className={`flex size-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition-colors ${hover}`}
                  >
                    <Icon className="size-[17px]" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
