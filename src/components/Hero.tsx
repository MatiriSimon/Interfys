import { ArrowDown, ArrowRight, Check, Code2, Layers3, Smartphone } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-slate-950 text-white"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(148,163,184,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.07)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:linear-gradient(to_bottom,black,transparent_90%)]"
      />
      <div
        aria-hidden="true"
        className="absolute -left-40 top-[-7rem] -z-10 size-[34rem] rounded-full bg-cyan-500/15 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="absolute -right-36 bottom-[-10rem] -z-10 size-[34rem] rounded-full bg-blue-500/10 blur-[130px]"
      />

      <div className="mx-auto grid min-h-[660px] max-w-7xl items-center gap-16 px-5 py-20 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:px-10 lg:py-24">
        <div className="max-w-2xl">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3.5 py-2 text-xs font-semibold tracking-wide text-cyan-200">
            <span className="size-1.5 rounded-full bg-cyan-300" />
            DIGITAL PRODUCTS, ENGINEERED FOR IMPACT
          </div>
          <h1 className="text-4xl font-bold leading-[1.12] tracking-tight sm:text-5xl lg:text-[3.65rem]">
            Software that moves{" "}
            <span className="text-cyan-300">your business</span> forward.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
            We design and build custom web applications, mobile apps, and
            payment integrations that help businesses and organizations do
            more—with confidence.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="https://wa.me/254725673734?text=Hello%20Interface%20Developers,%20I%20would%20like%20to%20inquire%20about%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-cyan-500 px-6 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-500/20 transition-all hover:-translate-y-0.5 hover:bg-cyan-400"
            >
              Chat on WhatsApp
              <ArrowRight size={17} />
            </a>
            <a
              href="#apps"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/20 px-6 text-sm font-bold text-white transition-colors hover:border-white/40 hover:bg-white/5"
            >
              Explore Our Apps
              <ArrowDown size={16} />
            </a>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-300">
            {["Built around your needs", "Modern & reliable", "Ready to scale"].map(
              (item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <span className="flex size-5 items-center justify-center rounded-full bg-cyan-300/15 text-cyan-200">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  {item}
                </span>
              ),
            )}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[500px]">
          <div className="absolute -inset-8 rounded-[3rem] bg-cyan-400/10 blur-3xl" />
          <div className="relative rotate-1 rounded-[2rem] border border-white/10 bg-slate-900/80 p-4 shadow-2xl shadow-black/30 backdrop-blur sm:p-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2">
                <span className="size-2.5 rounded-full bg-rose-400" />
                <span className="size-2.5 rounded-full bg-amber-300" />
                <span className="size-2.5 rounded-full bg-emerald-400" />
              </div>
              <span className="rounded-md bg-white/5 px-3 py-1 text-[10px] tracking-wide text-slate-400">
                YOUR NEXT BIG IDEA
              </span>
              <Code2 size={17} className="text-cyan-300" />
            </div>
            <div className="grid gap-3 py-5">
              <div className="rounded-2xl border border-white/10 bg-slate-800/80 p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-slate-400">Digital experiences</p>
                    <p className="mt-2 text-xl font-semibold text-white">
                      Made for people.
                    </p>
                  </div>
                  <span className="flex size-11 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">
                    <Layers3 size={22} />
                  </span>
                </div>
                <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-700">
                  <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-cyan-500 to-blue-400" />
                </div>
                <div className="mt-2 flex justify-between text-[10px] text-slate-500">
                  <span>Thoughtful design</span>
                  <span>75%</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/10 bg-slate-800/80 p-4">
                  <span className="flex size-9 items-center justify-center rounded-lg bg-blue-400/10 text-blue-300">
                    <Code2 size={19} />
                  </span>
                  <p className="mt-3 text-sm font-semibold">Web apps</p>
                  <p className="mt-1 text-xs text-slate-400">Fast. Flexible. Yours.</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-slate-800/80 p-4">
                  <span className="flex size-9 items-center justify-center rounded-lg bg-emerald-400/10 text-emerald-300">
                    <Smartphone size={19} />
                  </span>
                  <p className="mt-3 text-sm font-semibold">Mobile apps</p>
                  <p className="mt-1 text-xs text-slate-400">Wherever life goes.</p>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-white/10 pt-4 text-xs text-slate-400">
              <span>From the first sketch to launch</span>
              <span className="text-cyan-300">Let&apos;s build ↗</span>
            </div>
          </div>
          <div className="absolute -bottom-6 -left-5 hidden items-center gap-3 rounded-2xl border border-white/10 bg-slate-800 px-4 py-3 shadow-xl sm:flex">
            <span className="flex size-9 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">
              <Check size={19} />
            </span>
            <span>
              <span className="block text-sm font-semibold">Thoughtfully built</span>
              <span className="mt-0.5 block text-xs text-slate-400">
                Quality in every detail
              </span>
            </span>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-1/2 h-px w-[min(90%,1100px)] -translate-x-1/2 bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />
    </section>
  );
}
