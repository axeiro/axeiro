"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  GitBranch,
  Box,
  Cloud,
  Activity,
  Network,
  Terminal,
  ArrowRight,
  Server,
  Layers3,
  Workflow,
} from "lucide-react";

import Button from "../../components/Button";
import SectionLabel from "../../components/SectionLabel";

const architecture = [
  {
    number: "01",
    icon: GitBranch,
    title: "Connect",
    description:
      "Connect your source repository and deployment workflow.",
  },
  {
    number: "02",
    icon: Box,
    title: "Build",
    description:
      "Package applications into deployable container images.",
  },
  {
    number: "03",
    icon: Cloud,
    title: "Deploy",
    description:
      "Orchestrate application delivery to cloud infrastructure.",
  },
  {
    number: "04",
    icon: Activity,
    title: "Observe",
    description:
      "Monitor deployment progress and application activity.",
  },
];

const features = [
  {
    icon: GitBranch,
    title: "Repository integrations",
    description:
      "Connect Git-based workflows to your application delivery pipeline.",
  },
  {
    icon: Box,
    title: "Container workflows",
    description:
      "Build and manage container images as part of the deployment process.",
  },
  {
    icon: Cloud,
    title: "Cloud infrastructure",
    description:
      "Design deployment workflows around cloud networking and compute.",
  },
  {
    icon: Activity,
    title: "Deployment visibility",
    description:
      "Track deployment progress and surface useful operational information.",
  },
  {
    icon: Network,
    title: "Service architecture",
    description:
      "Organize platform capabilities into independently maintainable services.",
  },
  {
    icon: Terminal,
    title: "Developer experience",
    description:
      "Reduce repetitive deployment tasks through a more consistent workflow.",
  },
];

const roadmap = [
  {
    phase: "PHASE 01",
    icon: Server,
    title: "Deployment foundations",
    description:
      "Repository connections, container workflows, and core deployment operations.",
  },
  {
    phase: "PHASE 02",
    icon: Activity,
    title: "Operational intelligence",
    description:
      "Improve deployment visibility, service logs, and operational feedback.",
  },
  {
    phase: "PHASE 03",
    icon: Layers3,
    title: "Platform expansion",
    description:
      "Explore broader orchestration capabilities and additional infrastructure integrations.",
  },
];

const container =
  "relative mx-auto w-full max-w-360 px-5 sm:px-8 lg:px-12";

const blueGradient =
  "bg-linear-to-r from-blue-800 via-blue-600 to-blue-400 bg-clip-text text-transparent";

export default function CloudPage() {
  return (
    <main className="overflow-hidden bg-white text-[#111116]">

      {/* ========================================
          CLOUD HERO
      ======================================== */}

      <section className="relative isolate overflow-hidden border-b border-slate-200/70 bg-white">

        {/* Background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_45%,rgba(37,99,235,0.08),transparent_50%),linear-gradient(115deg,#ffffff_0%,#ffffff_45%,#f5f8ff_100%)]"
        />

        <div
          className={`${container} grid gap-10 pb-14 pt-24 sm:pb-20 sm:pt-32 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-8 lg:pb-20 lg:pt-36`}
        >

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="relative z-10 max-w-2xl"
          >

            <SectionLabel>Axeiro Cloud</SectionLabel>

            <h1 className="mt-6 text-[clamp(2.8rem,5vw,5rem)] font-semibold leading-[1.05] tracking-[-0.065em]">
              Deploy faster.
              <br />

              <span className={blueGradient}>
                Scale without friction.
              </span>
            </h1>

            <p className="mt-6 max-w-130 text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
              A cloud orchestration platform designed to simplify
              application deployment, infrastructure management, and
              delivery workflows.
            </p>

            {/* CTA BUTTONS */}
            <div className="mt-8 flex flex-wrap gap-3">

              <Button href="/contact" showArrow>
                Get Early Access
              </Button>

              <Button href="/engineering" variant="outline">
                Explore Engineering
              </Button>

            </div>

            {/* PLATFORM HIGHLIGHTS */}
            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-4 border-t border-slate-200/80 pt-6">

              {[
                {
                  icon: Cloud,
                  label: "Cloud Infrastructure",
                },
                {
                  icon: Workflow,
                  label: "Deployment Workflows",
                },
              ].map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-2.5"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-blue-50 text-blue-600">
                    <Icon size={19} strokeWidth={1.7} />
                  </span>

                  <span className="text-xs font-medium text-slate-600">
                    {label}
                  </span>
                </div>
              ))}

            </div>
          </motion.div>

          {/* RIGHT — CLOUD VISUAL */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, x: 12 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative mx-auto w-full max-w-180 lg:max-w-none"
          >

            <div className="relative h-85 w-full sm:h-120 lg:h-135 xl:h-150">

              {/* Outer Circle */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full border border-blue-200/40 sm:h-110 sm:w-110"
              />

              {/* Inner Circle */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-blue-200/30 sm:h-85 sm:w-85"
              />

              {/* Background Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-[60%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-300/15 blur-[90px]"
              />

              {/* Hero Image */}
              <Image
                src="/images/products/cloud/cloud-hero.png"
                alt="Axeiro Cloud infrastructure and application orchestration"
                fill
                priority
                sizes="(max-width: 1023px) 95vw, 55vw"
                className="object-contain object-center"
              />

            </div>

          </motion.div>

        </div>
      </section>


      {/* ========================================
          CLOUD ARCHITECTURE
      ======================================== */}

      <section className="relative isolate overflow-hidden border-b border-white/10 bg-[#050914] py-14 text-white sm:py-16 lg:py-20">

        {/* Background Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(37,99,235,0.15),transparent_60%)]"
        />

        {/* Technical Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-size-[60px_60px]"
        />

        <div className={container}>

          {/* Section Header */}
          <div className="grid gap-5 lg:grid-cols-[1fr_0.65fr] lg:items-end lg:gap-12">

            <div>
              <SectionLabel dark>Architecture</SectionLabel>

              <h2 className="mt-5 max-w-3xl text-3xl font-semibold leading-[1.1] tracking-[-0.055em] sm:text-4xl lg:text-5xl">
                From source code
                <br className="hidden sm:block" />{" "}

                <span className="bg-linear-to-r from-blue-500 to-cyan-300 bg-clip-text text-transparent">
                  to production.
                </span>
              </h2>
            </div>

            <p className="max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
              A streamlined deployment workflow connecting source
              control, containerization, infrastructure, and application
              delivery.
            </p>

          </div>

          {/* Architecture Workflow */}
          <div className="relative mt-10 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-6">

            {architecture.map(
              ({ number, icon: Icon, title, description }, index) => (
                <motion.article
                  key={number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                  }}
                  className="group relative flex h-full flex-col rounded-2xl border border-white/10 bg-[#0c1425]/85 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:bg-[#101d35]"
                >

                  {/* Connector Arrow */}
                  {index !== architecture.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="absolute -right-6 top-1/2 z-20 hidden h-6 w-6 -translate-y-1/2 items-center justify-center text-blue-400/70 lg:flex"
                    >
                      <ArrowRight size={17} strokeWidth={1.5} />
                    </div>
                  )}

                  <div className="flex items-start justify-between">

                    {/* Icon */}
                    <span className="flex h-14 w-14 items-center justify-center rounded-xl border border-blue-400/20 bg-linear-to-br from-blue-500/20 to-blue-900/20 text-blue-300 transition-all duration-300 group-hover:border-blue-400/50 group-hover:text-white">
                      <Icon size={27} strokeWidth={1.6} />
                    </span>

                    {/* Number */}
                    <span className="text-xs font-medium tracking-widest text-blue-300/50">
                      {number}
                    </span>

                  </div>

                  <h3 className="mt-6 text-xl font-semibold tracking-tight">
                    {title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-400">
                    {description}
                  </p>

                  {/* Bottom Accent */}
                  <div className="mt-auto pt-7">
                    <div className="h-0.5 w-8 rounded-full bg-blue-500/40 transition-all duration-500 group-hover:w-16 group-hover:bg-blue-400" />
                  </div>

                </motion.article>
              )
            )}

          </div>
        </div>
      </section>


      {/* ========================================
          PLATFORM CAPABILITIES
      ======================================== */}

      <section className="relative isolate overflow-hidden bg-[#fafbff] py-14 sm:py-16 lg:py-20">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_90%_0%,rgba(37,99,235,0.05),transparent_50%)]"
        />

        <div className={container}>

          <SectionLabel>Platform Capabilities</SectionLabel>

          {/* Section Header */}
          <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_0.7fr] lg:items-end lg:gap-16">

            <h2 className="max-w-3xl text-3xl font-semibold leading-[1.12] tracking-[-0.055em] sm:text-4xl lg:text-5xl">
              Infrastructure complexity,
              <br className="hidden lg:block" />{" "}

              <span className={blueGradient}>
                made manageable.
              </span>
            </h2>

            <p className="max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
              Build toward a consistent deployment experience with
              repository integrations, container workflows, cloud
              infrastructure provisioning, and deployment visibility.
            </p>

          </div>

          {/* Features Grid */}
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-5">

            {features.map(
              ({ icon: Icon, title, description }, index) => (
                <motion.article
                  key={title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.06,
                  }}
                  className="group relative isolate flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:border-blue-300/60 hover:shadow-[0_15px_40px_rgba(37,99,235,0.07)] sm:p-7"
                >

                  {/* Decorative Circles */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full border border-blue-100/70 transition-transform duration-700 group-hover:scale-125"
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full border border-blue-100/50"
                  />

                  {/* Card Glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.07),transparent_65%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />

                  {/* Icon */}
                  <div className="relative flex h-14 w-14 items-center justify-center rounded-xl border border-blue-100 bg-linear-to-br from-blue-50 to-[#edf3ff] text-blue-600">
                    <Icon
                      size={27}
                      strokeWidth={1.65}
                      className="transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>

                  {/* Content */}
                  <div className="relative mt-6">

                    <h3 className="text-lg font-semibold tracking-[-0.025em] text-[#111116] transition-colors duration-300 group-hover:text-blue-700">
                      {title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-500">
                      {description}
                    </p>

                  </div>

                  {/* Bottom Accent */}
                  <div className="relative mt-auto pt-6">
                    <div className="h-0.5 w-8 rounded-full bg-blue-200 transition-all duration-500 group-hover:w-16 group-hover:bg-blue-600" />
                  </div>

                </motion.article>
              )
            )}

          </div>
        </div>
      </section>


      {/* ========================================
          CLOUD ROADMAP
      ======================================== */}

      <section className="relative isolate overflow-hidden bg-[#050914] py-14 text-white sm:py-16 lg:py-20">

        {/* Background Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_15%,rgba(37,99,235,0.18),transparent_55%)]"
        />

        {/* Background Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-size-[60px_60px]"
        />

        {/* Decorative Circles */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-40 h-130 w-130 rounded-full border border-blue-400/10"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-28 h-106 w-106 rounded-full border border-blue-400/10"
        />

        <div className={container}>

          <SectionLabel dark>Roadmap</SectionLabel>

          <h2 className="mt-5 max-w-4xl text-3xl font-semibold leading-[1.12] tracking-[-0.055em] sm:text-4xl lg:text-5xl">
            Building the next layer of
            <br className="hidden sm:block" />{" "}

            <span className="bg-linear-to-r from-blue-500 via-blue-400 to-cyan-300 bg-clip-text text-transparent">
              cloud infrastructure.
            </span>
          </h2>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            Our roadmap focuses on making application deployment more
            accessible, observable, and repeatable.
          </p>

          {/* Roadmap Timeline */}
          <div className="relative mt-12 grid gap-6 md:grid-cols-3 lg:mt-16 lg:gap-8">

            {/* Timeline Connector */}
            <div
              aria-hidden="true"
              className="absolute left-[16.66%] right-[16.66%] top-2.5 hidden h-px bg-linear-to-r from-blue-500/60 via-blue-400/40 to-blue-500/20 md:block"
            />

            {roadmap.map(
              ({ phase, icon: Icon, title, description }, index) => (
                <motion.div
                  key={phase}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.12,
                  }}
                  className="relative flex flex-col"
                >

                  {/* Timeline Indicator */}
                  <div className="relative z-10 mb-5 hidden justify-center md:flex">

                    <span className="flex h-5 w-5 items-center justify-center rounded-full border border-blue-400/50 bg-[#050914]">
                      <span className="h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_12px_rgba(59,130,246,0.8)]" />
                    </span>

                  </div>

                  {/* Roadmap Card */}
                  <article className="group relative flex flex-1 flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0c1425]/85 p-6 backdrop-blur-md transition-all duration-300 hover:border-blue-400/40 sm:p-8">

                    {/* Phase Label */}
                    <span className="w-fit rounded-full border border-blue-400/20 bg-blue-500/10 px-3 py-1.5 text-[10px] font-semibold tracking-[0.15em] text-blue-300">
                      {phase}
                    </span>

                    {/* Icon */}
                    <div className="mt-6 flex h-14 w-14 items-center justify-center rounded-xl border border-blue-400/20 bg-linear-to-br from-blue-500/20 to-blue-900/20 text-blue-300">
                      <Icon size={27} strokeWidth={1.65} />
                    </div>

                    <h3 className="mt-6 text-xl font-semibold tracking-tight">
                      {title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-400">
                      {description}
                    </p>

                    <div className="mt-auto pt-7">
                      <div className="h-0.5 w-8 rounded-full bg-blue-500/40 transition-all duration-500 group-hover:w-16 group-hover:bg-blue-400" />
                    </div>

                  </article>

                </motion.div>
              )
            )}

          </div>
        </div>
      </section>


      {/* ========================================
          FINAL CTA
      ======================================== */}

      <section className="relative isolate overflow-hidden border-t border-white/10 bg-[#050914] py-14 text-white sm:py-16 lg:py-20">

        {/* Background Image */}
        <div className="pointer-events-none absolute inset-0 -z-20">

          <Image
            src="/images/common/cta-bg.png"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center"
          />

        </div>

        {/* Horizontal Gradient */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-r from-[#050914]/95 via-[#050914]/65 to-[#050914]/25"
        />

        {/* Top and Bottom Fade */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgba(5,9,20,0.45),transparent_45%,rgba(5,9,20,0.5))]"
        />

        {/* Mobile Overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[#050914]/40 md:hidden"
        />

        <div
          className={`${container} flex flex-col gap-8 md:flex-row md:items-center md:justify-between lg:gap-12`}
        >

          {/* CTA Content */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >

            <SectionLabel dark>
              Build With Axeiro
            </SectionLabel>

            <h2 className="mt-5 text-3xl font-semibold leading-[1.12] tracking-[-0.055em] sm:text-4xl lg:text-5xl">
              Your next deployment
              <br className="hidden sm:block" />{" "}

              <span className="bg-linear-to-r from-blue-500 via-blue-400 to-cyan-300 bg-clip-text text-transparent">
                starts here.
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
              Interested in the platform or want to collaborate on its
              development? Let’s talk about what you’re building.
            </p>

          </motion.div>

          {/* CTA Button */}
          <div className="shrink-0">
            <Button href="/contact" showArrow>
              Talk to Our Team
            </Button>
          </div>

        </div>
      </section>

    </main>
  );
}