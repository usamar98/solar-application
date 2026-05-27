import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  BatteryCharging,
  Building2,
  CheckCircle2,
  ChevronRight,
  Clock3,
  DollarSign,
  Factory,
  Home,
  Leaf,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  PlugZap,
  ShieldCheck,
  Star,
  SunMedium,
  Wrench,
  Zap
} from "lucide-react";
import { FaqAccordion } from "@/components/faq-accordion";
import { Header } from "@/components/header";
import { QuoteForm } from "@/components/quote-form";
import { Reveal } from "@/components/reveal";
import { siteConfig } from "@/config/site";

const serviceIcons: Record<string, LucideIcon> = {
  residential: Home,
  commercial: Building2,
  battery: BatteryCharging,
  maintenance: Wrench,
  offgrid: Leaf,
  ev: PlugZap
};

const painIcons = [DollarSign, ShieldCheck, Home, Leaf];

function SectionHeading({
  eyebrow,
  title,
  text,
  align = "left"
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow ? (
        <span className="eyebrow">
          <SunMedium className="size-4" aria-hidden="true" />
          {eyebrow}
        </span>
      ) : null}
      <h2 className="mt-5 text-3xl font-black tracking-tight text-navy-950 sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {text ? <p className="mt-5 text-base leading-8 text-navy-800 sm:text-lg">{text}</p> : null}
    </div>
  );
}

function PrimaryCta({ href = "#quote", children }: { href?: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="inline-flex items-center justify-center gap-2 rounded-md bg-solar-400 px-6 py-4 text-sm font-black text-navy-950 shadow-glow transition hover:bg-solar-300 focus:outline-none focus:ring-4 focus:ring-solar-300/45"
    >
      {children}
      <ArrowRight className="size-4" aria-hidden="true" />
    </a>
  );
}

function SecondaryCta({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="inline-flex items-center justify-center gap-2 rounded-md border border-white/18 bg-white/8 px-6 py-4 text-sm font-black text-surface transition hover:border-solar-300/65 hover:text-solar-300"
    >
      {children}
      <ChevronRight className="size-4" aria-hidden="true" />
    </a>
  );
}

function ProjectVisual({ index, size }: { index: number; size: string }) {
  return (
    <div className="project-visual relative h-48 overflow-hidden rounded-t-lg">
      <div className="absolute inset-x-0 bottom-0 h-24 bg-navy-950/88" />
      <div className="panel-pattern absolute bottom-8 left-6 h-24 w-[78%] -skew-x-12 rounded-md border border-white/18 bg-navy-900/92 shadow-2xl" />
      <div className="absolute right-5 top-5 rounded-md bg-surface/94 px-3 py-2 text-sm font-black text-navy-950 shadow-card">
        {size}
      </div>
      <div className="absolute left-5 top-5 grid size-11 place-items-center rounded-md bg-solar-400 text-navy-950">
        {index % 2 === 0 ? <BatteryCharging className="size-5" /> : <SunMedium className="size-5" />}
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <main className="overflow-hidden">
      <Header />

      <section id="home" className="relative isolate min-h-[88svh] overflow-hidden bg-navy-950 text-surface">
        <Image
          src="/assets/sunvolt-hero.png"
          alt="Modern rooftop solar panels and battery storage system at sunset"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="hero-overlay absolute inset-0" />
        <div className="section-shell relative grid min-h-[88svh] grid-cols-1 items-center gap-10 pb-14 pt-32 lg:grid-cols-[minmax(0,1fr)_440px]">
          <Reveal>
            <div className="max-w-4xl">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-md border border-white/14 bg-white/9 px-3 py-2 text-sm font-bold text-solar-300">
                <Zap className="size-4" aria-hidden="true" />
                {siteConfig.company.tagline}
              </div>
              <h1 className="mt-7 max-w-4xl text-5xl font-black tracking-tight sm:text-6xl lg:text-7xl">
                Power Your Home & Business With Reliable Solar Energy
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-surface/82 sm:text-xl">
                Professional solar panel installation, battery backup systems, and clean energy solutions designed to reduce electricity costs and increase energy independence.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <PrimaryCta>Get Free Solar Quote</PrimaryCta>
                <SecondaryCta href="#projects">View Our Projects</SecondaryCta>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                {siteConfig.trustBadges.map((badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center gap-2 rounded-md border border-white/14 bg-white/9 px-3 py-2 text-sm font-bold text-surface"
                  >
                    <CheckCircle2 className="size-4 text-solar-300" aria-hidden="true" />
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <aside className="rounded-lg border border-white/14 bg-surface p-5 text-ink shadow-card">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-bold text-navy-700">Solar savings preview</p>
                  <h2 className="mt-1 text-2xl font-black text-navy-950">Custom quote ready in 24 hours</h2>
                </div>
                <span className="grid size-12 place-items-center rounded-md bg-solar-300 text-navy-950">
                  <BatteryCharging className="size-6" aria-hidden="true" />
                </span>
              </div>
              <div className="mt-6 grid gap-4">
                {[
                  ["Estimated savings", "45% - 75%"],
                  ["Solar system size", "6kW - 40kW+"],
                  ["Battery backup", "Optional 10-60kWh"]
                ].map(([label, value]) => (
                  <div key={label} className="flex items-center justify-between gap-4 border-b border-line pb-4 last:border-b-0 last:pb-0">
                    <span className="text-sm font-semibold text-navy-700">{label}</span>
                    <span className="text-right text-lg font-black text-navy-950">{value}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 rounded-md bg-navy-950 p-4 text-surface">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-md bg-solar-400 text-navy-950">
                    <Phone className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-surface/70">Talk to a solar advisor</p>
                    <a href={siteConfig.company.phoneHref} className="text-lg font-black">
                      {siteConfig.company.phone}
                    </a>
                  </div>
                </div>
              </div>
            </aside>
          </Reveal>
        </div>
      </section>

      <section className="bg-surface py-10">
        <div className="section-shell grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.stats.map((stat) => (
            <Reveal key={stat.label}>
              <div className="border-l border-line pl-5">
                <p className="text-3xl font-black text-navy-950">{stat.value}</p>
                <p className="mt-1 text-sm font-bold text-navy-700">{stat.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-mist py-20 sm:py-24">
        <div className="section-shell">
          <Reveal>
            <SectionHeading
              eyebrow="Energy control"
              title="Electricity Costs Are Rising. Solar Gives You Control."
              text="Grid prices, outages, and unpredictable usage make energy planning harder for families and businesses. Solar turns your roof, land, or commercial site into a productive asset."
            />
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {siteConfig.painPoints.map((item, index) => {
              const Icon = painIcons[index] ?? Zap;
              return (
                <Reveal key={item.title} delay={index * 0.04}>
                  <article className="h-full rounded-lg border border-line bg-surface p-6 shadow-card">
                    <span className="grid size-12 place-items-center rounded-md bg-solar-300/60 text-navy-950">
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                    <h3 className="mt-6 text-xl font-black text-navy-950">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-navy-800">{item.description}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section id="services" className="bg-surface py-20 sm:py-24">
        <div className="section-shell">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
            <Reveal>
              <SectionHeading
                eyebrow="Services"
                title="Solar and Storage Services Built Around Real Energy Needs"
                text="From first consultation to after-installation support, SunVolt Energy packages solar design, installation, battery backup, and maintenance into one clear path."
              />
            </Reveal>
            <Reveal delay={0.1}>
              <div className="rounded-lg bg-navy-950 p-6 text-surface">
                <p className="text-sm font-bold text-solar-300">Lead-focused offer</p>
                <p className="mt-3 text-2xl font-black">Free system sizing, roof review, and savings estimate for qualified properties.</p>
              </div>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {siteConfig.services.map((service, index) => {
              const Icon = serviceIcons[service.icon] ?? SunMedium;
              return (
                <Reveal key={service.title} delay={index * 0.035}>
                  <article className="group flex h-full flex-col rounded-lg border border-line bg-mist p-6 transition hover:-translate-y-1 hover:border-solar-500/55 hover:bg-surface hover:shadow-card">
                    <span className="grid size-12 place-items-center rounded-md bg-navy-950 text-solar-300">
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                    <h3 className="mt-6 text-xl font-black text-navy-950">{service.title}</h3>
                    <p className="mt-3 flex-1 text-sm leading-7 text-navy-800">{service.description}</p>
                    <a href="#quote" className="mt-5 inline-flex items-center gap-2 text-sm font-black text-navy-950">
                      Learn More
                      <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden="true" />
                    </a>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section id="quote" className="bg-navy-950 py-20 text-surface sm:py-24">
        <div className="section-shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <Reveal>
            <div>
              <span className="inline-flex items-center gap-2 rounded-md border border-solar-300/35 bg-solar-300/12 px-3 py-1 text-sm font-bold text-solar-300">
                <BatteryCharging className="size-4" aria-hidden="true" />
                Free assessment
              </span>
              <h2 className="mt-5 text-4xl font-black tracking-tight sm:text-5xl">
                Get a Free Solar Assessment
              </h2>
              <p className="mt-5 max-w-xl text-lg leading-8 text-surface/78">
                Tell us about your property and power goals. Our team will prepare a practical next step for solar panels, battery storage, or both.
              </p>
              <div className="mt-8 grid gap-4">
                {[
                  "No pressure consultation",
                  "Clear estimate for system size and savings",
                  "Battery backup options explained in plain language"
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 text-sm font-bold text-surface">
                    <CheckCircle2 className="size-5 text-solar-300" aria-hidden="true" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <QuoteForm />
          </Reveal>
        </div>
      </section>

      <section id="battery" className="bg-mist py-20 sm:py-24">
        <div className="section-shell grid gap-12 lg:grid-cols-[1fr_0.95fr] lg:items-center">
          <Reveal>
            <div>
              <SectionHeading
                eyebrow="Battery storage"
                title="Store Solar Energy. Stay Powered During Outages."
                text="Battery storage helps customers use solar energy at night, protect essential circuits during outages, and gain better energy independence across homes, businesses, resorts, farms, and remote properties."
              />
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <PrimaryCta>Book a Consultation</PrimaryCta>
                <a
                  href={siteConfig.company.whatsappHref}
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-navy-950/14 bg-surface px-6 py-4 text-sm font-black text-navy-950 transition hover:border-mint-600 hover:text-mint-600"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  Ask About Batteries
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="grid gap-4 sm:grid-cols-2">
              {siteConfig.batteryFeatures.map((feature, index) => (
                <article
                  key={feature.title}
                  className={`rounded-lg border border-line p-6 shadow-card ${
                    index === 0 ? "bg-navy-950 text-surface sm:row-span-2" : "bg-surface text-ink"
                  }`}
                >
                  <span
                    className={`grid size-12 place-items-center rounded-md ${
                      index === 0 ? "bg-solar-400 text-navy-950" : "bg-mint-100 text-mint-600"
                    }`}
                  >
                    <BatteryCharging className="size-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 text-xl font-black">{feature.title}</h3>
                  <p className={`mt-3 text-sm leading-7 ${index === 0 ? "text-surface/76" : "text-navy-800"}`}>
                    {feature.description}
                  </p>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section id="projects" className="bg-surface py-20 sm:py-24">
        <div className="section-shell">
          <Reveal>
            <SectionHeading
              eyebrow="Case studies"
              title="Previous Installations That Show the Business Case"
              text="Use these project cards as placeholders for real local installations, photos, savings numbers, customer locations, and equipment details."
              align="center"
            />
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {siteConfig.projects.map((project, index) => (
              <Reveal key={project.title} delay={index * 0.035}>
                <article className="h-full overflow-hidden rounded-lg border border-line bg-mist shadow-card">
                  <ProjectVisual index={index} size={project.size} />
                  <div className="p-6">
                    <p className="flex items-center gap-2 text-sm font-bold text-navy-700">
                      <MapPin className="size-4" aria-hidden="true" />
                      {project.location}
                    </p>
                    <h3 className="mt-3 text-xl font-black text-navy-950">{project.title}</h3>
                    <div className="mt-4 grid gap-2 text-sm font-bold text-navy-800">
                      <span>System size: {project.size}</span>
                      <span>Savings: {project.savings}</span>
                    </div>
                    <p className="mt-4 text-sm leading-7 text-navy-800">{project.description}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="bg-navy-950 py-20 text-surface sm:py-24">
        <div className="section-shell grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <Reveal>
            <div>
              <span className="inline-flex items-center gap-2 rounded-md border border-white/16 bg-white/8 px-3 py-1 text-sm font-bold text-solar-300">
                <ShieldCheck className="size-4" aria-hidden="true" />
                Why choose us
              </span>
              <h2 className="mt-5 text-4xl font-black tracking-tight sm:text-5xl">
                A Solar Partner Built for Long-Term Trust
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-surface/78">
                SunVolt Energy combines practical energy planning, professional installation, premium equipment, and responsive after-installation support so every project feels clear from day one.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="grid gap-4 sm:grid-cols-2">
              {siteConfig.whyChooseUs.map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-lg border border-white/12 bg-white/7 p-4">
                  <CheckCircle2 className="size-5 shrink-0 text-solar-300" aria-hidden="true" />
                  <span className="text-sm font-bold">{item}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section id="reviews" className="bg-mist py-20 sm:py-24">
        <div className="section-shell">
          <Reveal>
            <SectionHeading
              eyebrow="Reviews"
              title="Homeowners and Businesses Want a Clear Process"
              text="Testimonials are written as realistic placeholders, ready to replace with real customer quotes, names, and project types."
              align="center"
            />
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {siteConfig.reviews.map((review, index) => (
              <Reveal key={review.name} delay={index * 0.04}>
                <figure className="flex h-full flex-col rounded-lg border border-line bg-surface p-6 shadow-card">
                  <div className="flex gap-1 text-solar-500" aria-label={`${review.rating} star rating`}>
                    {Array.from({ length: review.rating }).map((_, starIndex) => (
                      <Star key={starIndex} className="size-4 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <blockquote className="mt-5 flex-1 text-sm leading-7 text-navy-800">
                    "{review.quote}"
                  </blockquote>
                  <figcaption className="mt-6 border-t border-line pt-4">
                    <p className="font-black text-navy-950">{review.name}</p>
                    <p className="mt-1 text-sm font-semibold text-navy-700">{review.role}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-20 sm:py-24">
        <div className="section-shell">
          <Reveal>
            <SectionHeading
              eyebrow="Process"
              title="A Simple Path From First Call to Clean Power"
              text="The buying journey is designed to be easy for homeowners, facilities managers, farm owners, and business operators to understand."
              align="center"
            />
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {siteConfig.process.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.04}>
                <article className="relative h-full rounded-lg border border-line bg-mist p-6">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-sm font-black text-navy-700">Step {index + 1}</span>
                    <span className="grid size-10 place-items-center rounded-md bg-navy-950 text-solar-300">
                      {index === 0 ? <Phone className="size-5" /> : index === 1 ? <MapPin className="size-5" /> : index === 2 ? <Factory className="size-5" /> : <Wrench className="size-5" />}
                    </span>
                  </div>
                  <h3 className="mt-6 text-xl font-black text-navy-950">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-navy-800">{step.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="bg-mist py-20 sm:py-24">
        <div className="section-shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <Reveal>
            <SectionHeading
              eyebrow="FAQ"
              title="Answers Solar Buyers Usually Need First"
              text="The accordion is frontend-only and easy to customize for local incentives, financing, service areas, and installer-specific policies."
            />
          </Reveal>
          <Reveal delay={0.08}>
            <FaqAccordion />
          </Reveal>
        </div>
      </section>

      <section className="bg-solar-400 py-16 text-navy-950 sm:py-20">
        <div className="section-shell grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <Reveal>
            <div>
              <h2 className="text-4xl font-black tracking-tight sm:text-5xl">Ready to Start Saving With Solar?</h2>
              <p className="mt-4 max-w-2xl text-lg font-semibold leading-8 text-navy-900">
                Request a free solar quote today and find out how much energy you can generate from your property.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="#quote"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-navy-950 px-6 py-4 text-sm font-black text-surface transition hover:bg-navy-800"
              >
                Get Free Quote
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.company.whatsappHref}
                className="inline-flex items-center justify-center gap-2 rounded-md border border-navy-950/20 bg-surface/76 px-6 py-4 text-sm font-black text-navy-950 transition hover:bg-surface"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                Contact on WhatsApp
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="contact" className="bg-surface py-20 sm:py-24">
        <div className="section-shell grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <Reveal>
            <div>
              <SectionHeading
                eyebrow="Contact"
                title="Talk With a Solar Advisor"
                text="Replace these placeholders with the real company phone, WhatsApp, email, hours, and service territory for any country."
              />
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  { icon: Phone, label: "Phone", value: siteConfig.company.phone, href: siteConfig.company.phoneHref },
                  { icon: Mail, label: "Email", value: siteConfig.company.email, href: siteConfig.company.emailHref },
                  { icon: MessageCircle, label: "WhatsApp", value: siteConfig.company.whatsapp, href: siteConfig.company.whatsappHref },
                  { icon: Clock3, label: "Business hours", value: siteConfig.company.businessHours, href: null },
                  { icon: MapPin, label: "Service areas", value: siteConfig.company.serviceArea, href: null }
                ].map((item) => {
                  const Icon = item.icon;
                  const content = (
                    <div className="rounded-lg border border-line bg-mist p-5">
                      <span className="grid size-11 place-items-center rounded-md bg-navy-950 text-solar-300">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <p className="mt-4 text-sm font-bold text-navy-700">{item.label}</p>
                      <p className="mt-1 break-words text-base font-black text-navy-950">{item.value}</p>
                    </div>
                  );

                  return item.href ? (
                    <a key={item.label} href={item.href} className="block transition hover:-translate-y-1">
                      {content}
                    </a>
                  ) : (
                    <div key={item.label}>{content}</div>
                  );
                })}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-lg border border-line bg-navy-950 shadow-card">
              <div className="relative h-[430px]">
                <div className="absolute inset-0 opacity-35 panel-pattern" />
                <div className="absolute left-8 top-8 rounded-md bg-solar-400 px-4 py-3 text-sm font-black text-navy-950">
                  Google Maps Placeholder
                </div>
                <div className="absolute bottom-8 left-8 right-8 rounded-lg bg-surface p-5 text-ink">
                  <p className="text-sm font-bold text-navy-700">Service Area</p>
                  <p className="mt-1 text-2xl font-black text-navy-950">
                    {siteConfig.company.city} & Surrounding Areas
                  </p>
                  <p className="mt-3 text-sm leading-7 text-navy-800">
                    Add an embedded Google Map here when the business address is ready.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="bg-navy-950 py-12 text-surface">
        <div className="section-shell grid gap-10 md:grid-cols-2 lg:grid-cols-[1.2fr_0.7fr_0.7fr_0.9fr]">
          <div>
            <a href="#home" className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-md bg-solar-400 text-navy-950">
                <SunMedium className="size-6" aria-hidden="true" />
              </span>
              <span className="text-lg font-black">{siteConfig.company.name}</span>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-7 text-surface/70">
              Premium solar panel installation, battery storage, and clean energy solutions for residential and commercial properties.
            </p>
            <p className="mt-5 text-sm font-semibold text-surface/62">
              Copyright {new Date().getFullYear()} {siteConfig.company.name}. All rights reserved.
            </p>
          </div>

          <div>
            <h3 className="font-black text-solar-300">Quick Links</h3>
            <div className="mt-4 grid gap-3 text-sm font-semibold text-surface/76">
              {siteConfig.navigation.slice(0, 6).map((item) => (
                <a key={item.href} href={item.href} className="hover:text-solar-300">
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-black text-solar-300">Services</h3>
            <div className="mt-4 grid gap-3 text-sm font-semibold text-surface/76">
              {siteConfig.services.slice(0, 5).map((service) => (
                <a key={service.title} href="#services" className="hover:text-solar-300">
                  {service.title}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-black text-solar-300">Contact</h3>
            <div className="mt-4 grid gap-3 text-sm font-semibold text-surface/76">
              <a href={siteConfig.company.phoneHref} className="hover:text-solar-300">
                {siteConfig.company.phone}
              </a>
              <a href={siteConfig.company.emailHref} className="break-words hover:text-solar-300">
                {siteConfig.company.email}
              </a>
              <span>{siteConfig.company.serviceArea}</span>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {siteConfig.socials.map((social) => (
                <span key={social} className="rounded-md border border-white/14 px-3 py-2 text-xs font-black text-surface/78">
                  {social}
                </span>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
