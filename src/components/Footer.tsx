import { ArrowUpRight, Code2, Mail, MapPin, Phone } from "lucide-react";
import {
  FacebookIcon,
  GooglePlayIcon,
  XIcon,
  YouTubeIcon,
} from "./SocialIcons";

const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-5 pb-8 pt-16 sm:px-8 lg:px-10">
        <div className="grid gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1fr_1fr]">
          <div className="max-w-sm">
            <a href="#home" className="inline-flex items-center gap-2.5">
              <span className="flex size-10 items-center justify-center rounded-xl bg-cyan-500 text-white">
                <Code2 size={21} />
              </span>
              <span className="text-xl font-bold tracking-tight text-white">
                interf<span className="text-cyan-400">ace</span>
              </span>
            </a>
            <p className="mt-5 text-sm leading-6 text-slate-400">
              We build custom web and mobile applications that help businesses
              and organizations move forward.
            </p>
            <div className="mt-5 flex gap-2.5">
              <a
                href="https://www.facebook.com/symon.matiry"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Interface on Facebook"
                className="flex size-9 items-center justify-center rounded-full border border-white/10 text-slate-400 transition-colors hover:border-cyan-400 hover:text-cyan-300"
              >
                <FacebookIcon className="size-4" />
              </a>
              {/* TODO: Replace with the actual YouTube channel URL. */}
              <a
                href="https://www.youtube.com/@yourchannel"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Interface on YouTube"
                className="flex size-9 items-center justify-center rounded-full border border-white/10 text-slate-400 transition-colors hover:border-cyan-400 hover:text-cyan-300"
              >
                <YouTubeIcon className="size-4" />
              </a>
              {/* TODO: Replace with the actual X profile URL. */}
              <a
                href="https://x.com/yourhandle"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Interface on X"
                className="flex size-9 items-center justify-center rounded-full border border-white/10 text-slate-400 transition-colors hover:border-cyan-400 hover:text-cyan-300"
              >
                <XIcon className="size-4" />
              </a>
            </div>
          </div>

          <div>
            <h2 className="text-sm font-bold text-white">Explore</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {[
                ["Home", "#home"],
                ["Services", "#services"],
                ["Apps", "#apps"],
                ["Location", "#location"],
                ["Contact", "#contact"],
              ].map(([label, href]) => (
                <li key={label}>
                  <a
                    href={href}
                    className="transition-colors hover:text-cyan-300"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-bold text-white">Our apps</h2>
            <ul className="mt-5 space-y-4 text-sm">
              <li>
                {/* TODO: Replace with the live fundraising web app URL. */}
                <a
                  href="https://fundraising-web-placeholder.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-2.5 transition-colors hover:text-cyan-300"
                >
                  <Code2 size={16} className="mt-0.5 shrink-0 text-cyan-400" />
                  <span>
                    Fundraising Web App
                    <ArrowUpRight
                      size={13}
                      className="ml-1 inline opacity-50 transition-opacity group-hover:opacity-100"
                    />
                  </span>
                </a>
              </li>
              <li>
                {/* TODO: Replace with the published Google Play listing. */}
                <a
                  href="https://play.google.com/store/apps/details?id=com.interface.fundraising"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-2.5 transition-colors hover:text-cyan-300"
                >
                  <GooglePlayIcon className="mt-0.5 size-4 shrink-0 text-cyan-400" />
                  <span>
                    Fundraising Mobile App
                    <ArrowUpRight
                      size={13}
                      className="ml-1 inline opacity-50 transition-opacity group-hover:opacity-100"
                    />
                  </span>
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-bold text-white">Get in touch</h2>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="mt-0.5 shrink-0 text-cyan-400" />
                <span>Carrefour, Ruiru Town, Kenya</span>
              </li>
              <li>
                <a
                  href="tel:+254725673734"
                  className="flex items-center gap-2.5 transition-colors hover:text-cyan-300"
                >
                  <Phone size={16} className="shrink-0 text-cyan-400" />
                  +254 725 673 734
                </a>
              </li>
              <li>
                <a
                  href="mailto:matirisimon3@gmail.com"
                  className="flex items-center gap-2.5 transition-colors hover:text-cyan-300"
                >
                  <Mail size={16} className="shrink-0 text-cyan-400" />
                  matirisimon3@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Interface Web and Mobile Developers. All rights reserved.</p>
          <a
            href="https://wa.me/254725673734"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-cyan-300"
          >
            Proudly building from Ruiru, Kenya
          </a>
        </div>
      </div>
    </footer>
  );
}
