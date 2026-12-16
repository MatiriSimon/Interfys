import {
  AppWindow,
  CreditCard,
  PanelsTopLeft,
  Smartphone,
  Wrench,
} from "lucide-react";

const services = [
  {
    number: "01",
    icon: AppWindow,
    title: "Custom Web Development",
    description:
      "Fast, SEO-friendly web applications and business platforms built with modern frameworks like Next.js, React, and TypeScript.",
  },
  {
    number: "02",
    icon: Smartphone,
    title: "Mobile App Development",
    description:
      "Cross-platform iOS and Android applications designed for smooth performance and intuitive everyday use.",
  },
  {
    number: "03",
    icon: CreditCard,
    title: "Payment & API Integrations",
    description:
      "Connect your product to M-Pesa, cards, bank transfers, and the third-party services your business relies on.",
  },
  {
    number: "04",
    icon: PanelsTopLeft,
    title: "UI/UX & Product Design",
    description:
      "Responsive, accessible, and conversion-focused interfaces thoughtfully tailored to your users and goals.",
  },
  {
    number: "05",
    icon: Wrench,
    title: "Maintenance & Optimization",
    description:
      "Keep your digital products running smoothly with performance tuning, security hardening, and ongoing support.",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-slate-50 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-700">
            What we do
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Everything you need to build{" "}
            <span className="text-cyan-700">with confidence.</span>
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-600">
            From the first product idea to the details that keep it running, we
            bring the right people and technology to the work.
          </p>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ number, icon: Icon, title, description }) => (
            <article
              key={title}
              className="group rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-cyan-400 hover:shadow-xl hover:shadow-cyan-900/5 sm:p-7"
            >
              <div className="flex items-center justify-between">
                <span className="flex size-12 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700 transition-colors group-hover:bg-cyan-500 group-hover:text-white">
                  <Icon size={22} strokeWidth={1.8} />
                </span>
                <span className="text-xs font-semibold tracking-widest text-slate-300">
                  {number}
                </span>
              </div>
              <h3 className="mt-6 text-lg font-bold text-slate-900">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
