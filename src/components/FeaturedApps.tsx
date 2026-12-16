import { ArrowRight, ArrowUpRight, HeartHandshake, ShieldCheck } from "lucide-react";
import { GooglePlayIcon } from "./SocialIcons";

export default function FeaturedApps() {
  return (
    <section id="apps" className="bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-700">
              Made by Interface
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Built to bring people{" "}
              <span className="text-cyan-700">together.</span>
            </h2>
          </div>
          <p className="max-w-lg text-base leading-7 text-slate-600">
            Explore our fundraising products—thoughtfully designed to make
            launching and supporting campaigns simple.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <article className="relative isolate overflow-hidden rounded-[2rem] bg-slate-950 p-7 text-white sm:p-9">
            <div
              aria-hidden="true"
              className="absolute -right-20 -top-20 -z-10 size-72 rounded-full bg-cyan-500/20 blur-[80px]"
            />
            <div className="flex size-12 items-center justify-center rounded-2xl bg-cyan-300/10 text-cyan-200">
              <HeartHandshake size={25} />
            </div>
            <p className="mt-7 text-xs font-bold uppercase tracking-[0.16em] text-cyan-200">
              Fundraising · Web platform
            </p>
            <h3 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
              Fundraising Web Platform
            </h3>
            <p className="mt-4 max-w-md text-sm leading-6 text-slate-300">
              A fast, secure online platform for creating fundraising
              campaigns, sharing your cause, and making it easy for supporters
              to contribute.
            </p>
            <div className="mt-6 flex flex-wrap gap-4 text-xs font-medium text-slate-300">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck size={15} className="text-cyan-300" />
                Secure contributions
              </span>
              <span className="inline-flex items-center gap-2">
                <ArrowRight size={15} className="text-cyan-300" />
                Simple campaign setup
              </span>
            </div>
            {/* TODO: Replace the placeholder URL with the live fundraising web app URL. */}
            <a
              href="https://fundraising-web-placeholder.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-full bg-cyan-400 px-5 text-sm font-bold text-slate-950 transition-colors hover:bg-cyan-300"
            >
              Launch Web App
              <ArrowUpRight size={16} />
            </a>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-12 -right-10 hidden w-52 rotate-[-8deg] rounded-t-2xl border border-white/10 bg-slate-800/80 p-4 shadow-2xl sm:block"
            >
              <div className="h-2 w-14 rounded-full bg-cyan-300/60" />
              <div className="mt-4 h-20 rounded-xl bg-gradient-to-br from-cyan-400/30 to-blue-500/10" />
              <div className="mt-4 h-2 w-3/4 rounded-full bg-white/20" />
              <div className="mt-2 h-2 w-1/2 rounded-full bg-white/10" />
              <div className="mt-4 h-7 rounded-lg bg-cyan-400/70" />
            </div>
          </article>

          <article className="relative isolate overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-50 p-7 sm:p-9">
            <div
              aria-hidden="true"
              className="absolute -right-16 -top-24 -z-10 size-72 rounded-full bg-emerald-300/30 blur-[90px]"
            />
            <div className="flex size-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
              <GooglePlayIcon className="size-6" />
            </div>
            <p className="mt-7 text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">
              Fundraising · Android app
            </p>
            <h3 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Fundraising Mobile App
            </h3>
            <p className="mt-4 max-w-md text-sm leading-6 text-slate-600">
              Take campaigns with you. Manage fundraising and support the causes
              you care about from wherever you are.
            </p>
            <div className="mt-6 flex flex-wrap gap-4 text-xs font-medium text-slate-600">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck size={15} className="text-emerald-600" />
                Simple and convenient
              </span>
              <span className="inline-flex items-center gap-2">
                <HeartHandshake size={15} className="text-emerald-600" />
                Campaigns on the go
              </span>
            </div>
            {/* TODO: Replace the placeholder with the published Google Play listing. */}
            <a
              href="https://play.google.com/store/apps/details?id=com.interface.fundraising"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-full bg-slate-900 px-5 text-sm font-bold text-white transition-colors hover:bg-slate-800"
            >
              <GooglePlayIcon className="size-[17px]" />
              Get it on Google Play
              <ArrowUpRight size={15} />
            </a>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-10 -right-4 hidden h-64 w-32 rotate-[8deg] rounded-[2rem] border-[5px] border-slate-800 bg-white p-2 shadow-2xl sm:block"
            >
              <div className="h-full overflow-hidden rounded-[1.4rem] bg-slate-50 p-2">
                <div className="mx-auto mb-4 h-1 w-8 rounded-full bg-slate-300" />
                <div className="h-14 rounded-xl bg-gradient-to-br from-emerald-300 to-cyan-300" />
                <div className="mt-3 h-2 w-4/5 rounded bg-slate-300" />
                <div className="mt-2 h-2 w-3/5 rounded bg-slate-200" />
                <div className="mt-5 h-12 rounded-xl bg-emerald-100" />
                <div className="mt-2 h-12 rounded-xl bg-cyan-50" />
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
