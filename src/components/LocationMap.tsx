import { Clock3, Mail, MapPin, Phone } from "lucide-react";

export default function LocationMap() {
  return (
    <section id="location" className="bg-slate-50 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-12 max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-700">
            Find us
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Local roots. <span className="text-cyan-700">Big ideas.</span>
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-600">
            Based in Ruiru, Kenya. Get in touch or stop by to talk about what
            you&apos;re building.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-stretch">
          <div className="flex flex-col justify-center rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-200 sm:p-9">
            <div className="flex gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700">
                <MapPin size={21} />
              </span>
              <div>
                <h3 className="font-bold text-slate-900">Our office</h3>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  Carrefour, Ruiru Town
                  <br />
                  Kenya
                </p>
              </div>
            </div>
            <div className="my-6 h-px bg-slate-100" />
            <div className="flex gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700">
                <Clock3 size={21} />
              </span>
              <div>
                <h3 className="font-bold text-slate-900">Business hours</h3>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  Monday – Saturday
                  <br />
                  9:00 AM – 6:00 PM EAT
                </p>
              </div>
            </div>
            <div className="my-6 h-px bg-slate-100" />
            <div className="flex gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700">
                <Phone size={21} />
              </span>
              <div>
                <h3 className="font-bold text-slate-900">Call or WhatsApp</h3>
                <a
                  href="tel:+254725673734"
                  className="mt-1 block text-sm text-slate-600 transition-colors hover:text-cyan-700"
                >
                  +254 725 673 734
                </a>
                <span className="text-xs text-slate-500">0725673734</span>
              </div>
            </div>
            <div className="mt-6 flex gap-4 border-t border-slate-100 pt-6">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700">
                <Mail size={21} />
              </span>
              <div>
                <h3 className="font-bold text-slate-900">Email</h3>
                <a
                  href="mailto:matirisimon3@gmail.com"
                  className="mt-1 break-all text-sm text-slate-600 transition-colors hover:text-cyan-700"
                >
                  matirisimon3@gmail.com
                </a>
              </div>
            </div>
          </div>
          <div className="min-h-[350px] overflow-hidden rounded-3xl border border-slate-200 bg-slate-200 shadow-sm lg:min-h-[490px]">
            <iframe
              title="Map showing Carrefour Ruiru in Ruiru, Kenya"
              src="https://maps.google.com/maps?q=Carrefour%20Ruiru&t=&z=15&ie=UTF8&iwloc=&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[350px] w-full border-0 lg:min-h-[490px]"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
