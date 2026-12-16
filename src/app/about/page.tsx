"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowRight,
  Blocks,
  Code2,
  Compass,
  Gamepad2,
  Layers3,
  MessageCircle,
  Smartphone,
} from "lucide-react";

const WHATSAPP_NUMBER = "+26772971852";

function waLink(message: string) {
  const digits = WHATSAPP_NUMBER.replace(/[^\d]/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export default function AboutPage() {
  return (
    <main id="main" className="bg-[var(--background)] text-[var(--foreground)]">
      <section className="section-shell">
        <div className="container">
          <div className="card-elevated overflow-hidden">
            <div className="bg-[linear-gradient(180deg,#fffefb_0%,#f7f1e4_100%)] p-6 md:p-10">
              <div className="eyebrow">
                <Layers3 size={15} />
                ADMIN HUB GLOBAL · ABOUT
              </div>

              <h1 className="max-w-[16ch]">
                Digital Business Tools &amp; Interactive Experiences.
              </h1>

              <p className="mt-4 max-w-[68ch] text-base leading-8 text-[var(--text-secondary)]">
                Admin Hub Global is a Botswana-based digital product and
                software practice. We design and develop connected digital
                experiences that help businesses, organisations and people
                make practical use of technology — from everyday workflows
                and customer-facing services to applications, games and
                interactive products.
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link href="/" className="btn btn-primary" prefetch={false}>
                  Explore our work
                  <ArrowRight size={18} />
                </Link>
                <a
                  href={waLink(
                    "Hello Admin Hub Global. I would like to discuss a digital product, software or systems opportunity."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  <MessageCircle size={18} />
                  Start a conversation
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell pt-0">
        <div className="container">
          <div className="grid gap-6 lg:grid-cols-3">
            <InfoPanel
              eyebrow="What we build"
              title="Connected digital products"
              icon={<Blocks size={18} />}
            >
              <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">
                We bring the public experience and the work behind it into
                one considered product: useful information, customer or
                citizen journeys, accounts, requests and operational tools.
              </p>
              <ul className="mt-4 space-y-3">
                {[
                  "Business and organisational operating systems",
                  "Web applications and progressive web apps",
                  "Customer portals, service directories and digital storefronts",
                  "Request, booking and workflow tools",
                ].map((item) => (
                  <Bullet key={item}>{item}</Bullet>
                ))}
              </ul>
            </InfoPanel>

            <InfoPanel
              eyebrow="How we work"
              title="From real need to working software"
              icon={<Compass size={18} />}
            >
              <ol className="mt-4 space-y-3">
                {[
                  ["Understand", "Learn how the organisation, its people and its processes work today."],
                  ["Design", "Shape clear journeys and interfaces around the people who will use them."],
                  ["Build", "Develop the application, data flows and supporting functionality in practical stages."],
                  ["Improve", "Test, refine and support the product as requirements and use evolve."],
                ].map(([title, desc], index) => (
                  <li
                    key={title}
                    className="rounded-[1.25rem] border border-[var(--border)] bg-white/80 p-4"
                  >
                    <div className="flex items-start gap-3">
                      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--brand-primary)] text-xs font-extrabold text-[var(--text-on-brand)]">
                        {index + 1}
                      </span>
                      <span>
                        <span className="block text-sm font-extrabold text-[var(--text-primary)]">
                          {title}
                        </span>
                        <span className="mt-1 block text-sm leading-7 text-[var(--text-secondary)]">
                          {desc}
                        </span>
                      </span>
                    </div>
                  </li>
                ))}
              </ol>
            </InfoPanel>

            <InfoPanel
              eyebrow="Our capabilities"
              title="Technology with a purpose"
              icon={<Code2 size={18} />}
            >
              <ul className="mt-4 space-y-3">
                {[
                  ["Application development", "Responsive web apps and installable mobile-first experiences."],
                  ["Workflow digitisation", "Structured enquiries, requests, bookings and operational journeys."],
                  ["Data and integrations", "Application data models, authentication and connected services."],
                  ["Interactive experiences", "Games, learning experiences and engaging digital products."],
                  ["Ongoing improvement", "Testing, maintenance and feature development."],
                ].map(([title, desc]) => (
                  <li key={title} className="border-b border-[var(--border)] pb-3 last:border-0">
                    <p className="text-sm font-extrabold text-[var(--text-primary)]">{title}</p>
                    <p className="mt-1 text-sm leading-7 text-[var(--text-secondary)]">{desc}</p>
                  </li>
                ))}
              </ul>
            </InfoPanel>
          </div>

          <section className="mt-8 card-outline-gold">
            <div className="card-inner md:p-7">
              <div className="eyebrow">
                <Smartphone size={15} />
                BUILT AROUND PEOPLE
              </div>
              <h2 className="mt-2 text-2xl">Useful on the devices people already use.</h2>
              <p className="mt-3 max-w-[72ch] text-sm leading-7 text-[var(--text-secondary)]">
                We give particular attention to mobile-first design, clear
                information, accessible interactions and practical performance.
                Where a product requires it, we explore installable app
                experiences, offline-aware journeys and integrations with
                approved services and infrastructure. Security, hosting and
                data handling are considered against the requirements of each
                project and its operating environment.
              </p>
            </div>
          </section>

          <section className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="card-outline-gold">
              <div className="card-inner md:p-6">
                <div className="eyebrow">
                  <Gamepad2 size={15} />
                  INTERACTIVE EXPERIENCES
                </div>
                <h2 className="mt-2 text-xl">Beyond conventional applications.</h2>
                <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">
                  Our work also explores games and interactive products for
                  entertainment, learning, participation and digital
                  engagement. These experiences are developed as products in
                  their own right, not simply decorative additions.
                </p>
              </div>
            </div>
            <div className="card-outline-gold">
              <div className="card-inner md:p-6">
                <div className="eyebrow">THE PEOPLE BEHIND THE WORK</div>
                <h2 className="mt-2 text-xl">A hands-on product practice.</h2>
                <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">
                  Admin Hub Global was founded by Ayanda Kopano Gatsha, a
                  Technical Operations &amp; Product Systems Specialist whose
                  work connects operational understanding, product thinking
                  and software delivery.
                </p>
                <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">
                  The focus is on understanding the problem, building
                  something useful and improving it through real feedback.
                </p>
              </div>
            </div>
          </section>

          <div className="mt-8 frame-gold p-5 text-sm leading-7 text-[var(--text-secondary)]">
            <b className="text-[var(--text-primary)]">Work with Admin Hub Global.</b>{" "}
            If you have a business, organisational or product challenge to
            explore, tell us what you are trying to achieve and we can discuss
            the appropriate next step.
            <div className="mt-4">
              <a
                href={waLink(
                  "Hello Admin Hub Global. I would like to discuss a digital product, software or systems opportunity."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <MessageCircle size={18} />
                Contact Admin Hub
                <ArrowRight size={18} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function InfoPanel({
  eyebrow,
  title,
  icon,
  children,
}: {
  eyebrow: string;
  title: string;
  icon: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="card-outline-gold h-full">
      <div className="card-inner md:p-6">
        <div className="eyebrow mb-0">
          {icon}
          {eyebrow}
        </div>
        <h2 className="mt-2 text-xl">{title}</h2>
        {children}
      </div>
    </section>
  );
}

function Bullet({ children }: { children: ReactNode }) {
  return (
    <li className="flex gap-2 text-sm leading-7 text-[var(--text-secondary)]">
      <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand-primary)]" />
      <span>{children}</span>
    </li>
  );
}
