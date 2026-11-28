
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChartNoAxesCombined,
  Activity,
  Database,
  Workflow,
  Cpu,
  ShieldCheck,
  Gauge,
  Layers3,
  GitBranch,
  BarChart3,
  TrendingUp,
  Terminal,
  Network,
  Clock3,
} from "lucide-react";

import SectionLabel from "../../components/SectionLabel";
import { FaCheck } from "react-icons/fa6";
import { LuActivity, LuArrowRight, LuBellRing, LuChartCandlestick, LuChartNoAxesCombined, LuDatabase, LuGauge, LuLockKeyhole, LuNetwork, LuPuzzle, LuServer, LuShieldCheck, LuWorkflow } from "react-icons/lu";

const capabilities = [
  {
    icon: Database,
    title: "Market Data Infrastructure",
    description:
      "Explore the data ingestion, processing, and storage foundations needed for data-driven trading systems.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Strategy Research",
    description:
      "Build a foundation for evaluating quantitative ideas, analysing historical data, and studying strategy behaviour.",
  },
  {
    icon: Workflow,
    title: "Execution Workflows",
    description:
      "Design modular workflows for coordinating strategy signals, order-related processes, and downstream services.",
  },
  {
    icon: Gauge,
    title: "Performance Engineering",
    description:
      "Focus on system responsiveness, efficient processing, and observable backend components.",
  },
];

const infrastructure = [
  {
    number: "01",
    icon: Network,
    title: "Data Ingestion",
    description:
      "Receive and organise market data from supported sources.",
  },
  {
    number: "02",
    icon: Cpu,
    title: "Strategy Processing",
    description:
      "Evaluate data through configurable research and strategy logic.",
  },
  {
    number: "03",
    icon: GitBranch,
    title: "Signal Management",
    description:
      "Structure strategy outputs and route signals through defined workflows.",
  },
  {
    number: "04",
    icon: Activity,
    title: "Monitoring & Analysis",
    description:
      "Observe system activity and analyse performance and operational behaviour.",
  },
];

const principles = [
  {
    icon: ShieldCheck,
    title: "Risk-Aware Design",
    description:
      "Treat risk controls, validation, and operational safeguards as important parts of system design.",
  },
  {
    icon: Clock3,
    title: "Performance Conscious",
    description:
      "Consider latency, throughput, and resource usage when designing processing pipelines.",
  },
  {
    icon: Layers3,
    title: "Modular Architecture",
    description:
      "Separate data processing, strategy logic, and infrastructure into maintainable components.",
  },
];

const gradientText =
  "bg-gradient-to-r from-blue-800 via-blue-600 to-blue-500 bg-clip-text text-transparent";

const reveal = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function Reveal({ children, className = "" }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={reveal}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function CapabilityCard({ item, index }) {
  const Icon = item.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      className="group rounded-2xl border border-slate-200/80 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-950/[0.05] sm:p-6"
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
        <Icon size={22} strokeWidth={1.7} />
      </span>

      <h3 className="mt-5 text-base font-semibold tracking-tight">
        {item.title}
      </h3>

      <p className="mt-2 text-xs leading-6 text-slate-600 sm:text-sm">
        {item.description}
      </p>
    </motion.article>
  );
}

const algoHighlights = [
  {
    icon: LuGauge,
    label: "Latency",
    value: "Optimised",
  },
  {
    icon: LuActivity,
    label: "Reliability",
    value: "Focused",
  },
  {
    icon: LuWorkflow,
    label: "Strategies",
    value: "Modular",
  },
  {
    icon: LuChartCandlestick,
    label: "Markets",
    value: "Multi-Asset",
  },
];

const algoFeatures = [
  {
    icon: LuNetwork,
    title: "Multi-Broker Support",
    description:
      "Connect with brokers and exchanges through unified integration workflows.",
  },
  {
    icon: LuDatabase,
    title: "Real-Time & Historical Data",
    description:
      "Build data pipelines for market analysis, backtesting and trading workflows.",
  },
  {
    icon: LuChartNoAxesCombined,
    title: "Strategy Backtesting",
    description:
      "Test and validate trading strategies using historical market data and analytics.",
  },
  {
    icon: LuShieldCheck,
    title: "Risk Management",
    description:
      "Support risk controls, position limits and configurable alert workflows.",
  },
  {
    icon: LuServer,
    title: "Scalable Infrastructure",
    description:
      "Modular infrastructure designed to support multiple trading strategies.",
  },
  {
    icon: LuBellRing,
    title: "Monitoring & Alerts",
    description:
      "Track strategy performance, system activity and operational notifications.",
  },
  {
    icon: LuPuzzle,
    title: "Extensible & Flexible",
    description:
      "Build custom strategy workflows using modern frameworks and languages.",
  },
  {
    icon: LuLockKeyhole,
    title: "Secure & Reliable",
    description:
      "Security-focused architecture with reliability and maintainability in mind.",
  },
];

export default function AlgoPage() {
  return (
    <main className="overflow-hidden bg-[#fcfbfa] text-[#111116]">
      {/* HERO */}
      <section className="relative isolate overflow-hidden border-b border-slate-200/70">
        <div className="absolute inset-0 bg-[#050610]" />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_40%,rgba(94,64,255,0.25),transparent_42%),radial-gradient(ellipse_at_95%_90%,rgba(25,83,190,0.14),transparent_40%)]"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-20 bg-[linear-gradient(rgba(139,130,255,0.16)_1px,transparent_1px),linear-gradient(90deg,rgba(139,130,255,0.16)_1px,transparent_1px)] bg-size-[48px_48px] mask-[linear-gradient(to_right,transparent,black)]"
        />

        <div className="relative mx-auto grid w-full max-w-360 gap-8 px-5 pb-14 pt-12 sm:px-8 sm:pb-20 sm:pt-16 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-12 lg:px-12 lg:py-24">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={reveal}
            className="relative z-10 max-w-152.5"
          >
            <SectionLabel dark>Axeiro Algo</SectionLabel>

            <h1 className="mt-6 text-[clamp(2.8rem,5.5vw,5rem)] font-semibold leading-[0.99] tracking-[-0.065em] text-white">
              Engineering
              <br />
              the Future of
              <br />
              <span className="bg-linear-to-r from-blue-800 via-blue-600 to-blue-400 bg-clip-text text-transparent">
                Trading Systems.
              </span>
            </h1>

            <p className="mt-6 max-w-130 text-sm leading-7 text-slate-300 sm:text-base sm:leading-8">
              An algorithmic trading infrastructure initiative focused on
              market data, strategy processing, and the backend systems that
              support data-driven trading workflows.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="#infrastructure"
                className="group inline-flex min-h-11 items-center justify-center gap-3 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-blue-500"
              >
                Explore the Infrastructure
                <ArrowRight
                  size={15}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/contact?interest=axeiro-algo"
                className="inline-flex min-h-11 items-center justify-center rounded-lg border border-white/20 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white transition hover:border-blue-400 hover:bg-white/[0.08]"
              >
                Discuss a Collaboration
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-5 gap-y-3 border-t border-white/10 pt-5 text-xs text-slate-400">
              <span className="flex items-center gap-2">
                <Database size={15} className="text-blue-300" />
                Market Data
              </span>
              <span className="flex items-center gap-2">
                <Activity size={15} className="text-blue-300" />
                Strategy Systems
              </span>
              <span className="flex items-center gap-2">
                <Terminal size={15} className="text-blue-300" />
                Backend Infrastructure
              </span>
            </div>
          </motion.div>

          {/* Trading infrastructure visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.12 }}
            className="relative mx-auto w-full max-w-[680px] lg:max-w-none"
          >
            <div
              aria-hidden="true"
              className="absolute inset-[10%] rounded-full bg-blue-600/20 blur-3xl"
            />

            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0b0d1a]/90 p-3 shadow-2xl shadow-blue-950/20 backdrop-blur-xl sm:p-5">
              <div className="flex items-center justify-between border-b border-white/10 px-2 pb-4">
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.18em] text-blue-500">
                    AXEIRO / ALGO
                  </p>
                  <p className="mt-1 text-sm font-medium text-white">
                    Trading Infrastructure
                  </p>
                </div>

                <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/10 px-3 py-1.5 text-[10px] text-white">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                  Research & Development
                </span>
              </div>

              <div className="relative mt-3 aspect-5/4 overflow-hidden rounded-xl bg-[#090b17] sm:aspect-6/4">
                <Image
                  src="/images/products/algo/hero.avif"
                  alt="Financial market data and algorithmic trading workstation"
                  fill
                  priority
                  sizes="(max-width: 1023px) 90vw, 48vw"
                  className="object-cover opacity-80"
                />

                <div className="absolute inset-0 bg-linear-to-t from-[#070914]/90 via-[#070914]/15 to-[#070914]/10" />

                <div className="absolute inset-x-4 top-4 flex flex-wrap gap-2 sm:inset-x-5 sm:top-5">
                  {[
                    "MARKET DATA",
                    "PROCESSING",
                    "ANALYTICS",
                  ].map((label) => (
                    <span
                      key={label}
                      className="rounded-md border border-white/15 bg-black/40 px-2.5 py-1.5 text-[9px] tracking-wider text-white backdrop-blur-md"
                    >
                      {label}
                    </span>
                  ))}
                </div>

                <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5">
                  <p className="text-[10px] tracking-[0.16em] text-blue-100">
                    DATA → LOGIC → INSIGHT
                  </p>

                  <p className="mt-2 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                    Infrastructure for
                    <br />
                    data-driven strategies.
                  </p>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2 sm:gap-3">
                {[
                  { icon: Database, label: "Data Pipelines" },
                  { icon: Workflow, label: "Strategy Logic" },
                  { icon: Activity, label: "Observability" },
                ].map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="flex flex-col items-center gap-2 rounded-lg border border-white/10 bg-white/3 p-3 text-center sm:flex-row sm:justify-center sm:gap-2 sm:px-2"
                  >
                    <Icon size={16} className="shrink-0 text-blue-300" />
                    <span className="text-[9px] text-white sm:text-[10px]">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      {/* WHAT IS AXEIRO ALGO */}
<section className="relative isolate overflow-hidden border-y border-slate-200/60 bg-[#fcfbfa]">

 

  <div className="relative mx-auto grid w-full max-w-360 items-center gap-8 px-5 py-10 sm:px-8 sm:py-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:px-12 lg:py-16">

    {/* LEFT — Trading Illustration */}
    <motion.div
      initial={{ opacity: 0, x: -24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7 }}
      className="relative w-full"
    >
      <div className="relative h-70 w-full sm:h-95 lg:h-110 xl:h-120">

        

        {/* Main Illustration */}
        <Image
          src="/images/products/algo/Glossy 3D Trading Analytics Platform.png"
          alt="Algorithmic trading infrastructure for strategy analysis, backtesting, deployment and monitoring"
          fill
          sizes="(max-width: 1023px) 100vw, 55vw"
          className="object-contain object-center"
        />

      </div>
    </motion.div>

    {/* RIGHT — Content */}
    <Reveal className="relative z-10 max-w-2xl">

      <SectionLabel>What is Axeiro Algo</SectionLabel>

      <h2 className="mt-5 text-3xl font-semibold leading-[1.1] tracking-[-0.055em] text-[#111116] sm:text-4xl lg:text-5xl">
        From Ideas to
        <br />

        <span className="bg-linear-to-r from-blue-800 via-blue-600 to-blue-400 bg-clip-text text-transparent">
          Data-Driven Strategies.
        </span>
      </h2>

      <p className="mt-5 max-w-xl text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
        Axeiro Algo is an algorithmic trading infrastructure initiative
        designed for developers, quantitative researchers, and trading
        firms. It aims to provide the building blocks to research,
        backtest, deploy, monitor, and scale data-driven trading strategies.
      </p>

      {/* Feature Highlights */}
      <div className="mt-6 space-y-3.5">

        {[
          "Develop and test trading strategies",
          "Explore integrations with brokers and exchanges",
          "Support strategy monitoring and alert workflows",
          "Designed for traders, firms and institutions",
        ].map((item, index) => (
          <motion.div
            key={item}
            initial={{ opacity: 0, x: 12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.4,
              delay: index * 0.08,
            }}
            className="flex items-start gap-3"
          >
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white shadow-sm shadow-blue-600/20">
              <FaCheck size={13} strokeWidth={2.8} />
            </span>

            <span className="text-sm leading-6 text-slate-600 sm:text-base">
              {item}
            </span>
          </motion.div>
        ))}

      </div>

    </Reveal>

  </div>
</section>

      {/* INTRODUCTION */}
      <section className="py-14 sm:py-16 lg:py-20">
        <div className="mx-auto grid w-full max-w-360 gap-8 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-14 lg:px-12">
          <Reveal className="max-w-xl">
            <SectionLabel>Our approach</SectionLabel>

            <h2 className="mt-5 text-3xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-4xl">
              Beyond the Strategy.
              <br />
              <span className={gradientText}>
                Build the System Behind It.
              </span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              Trading systems depend on more than a strategy alone. Data
              quality, processing pipelines, execution workflows, monitoring,
              and risk controls all influence how a system operates.
              Axeiro Algo explores these engineering foundations as part of a
              broader trading infrastructure vision.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {capabilities.map((item, index) => (
              <CapabilityCard
                key={item.title}
                item={item}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>
            {/* KEY FEATURES */}
<section className="relative isolate overflow-hidden bg-white">

  {/* =========================================
      DARK FEATURE BANNER
  ========================================= */}

  <div className="relative isolate overflow-hidden bg-[#03050c] text-white">

    {/* Background Image */}
    <div className="pointer-events-none absolute inset-0 -z-20">
      <Image
        src="/images/products/algo/features-bg.png"
        alt="Algorithmic trading workstation with multiple market analysis displays"
        fill
        sizes="100vw"
        className="object-cover object-[70%_center] lg:object-center"
      />
    </div>

    {/* Left Gradient Overlay */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-r from-[#03050c] via-[#03050c]/75 to-transparent"
    />

    {/* Top and Bottom Fade */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgba(3,5,12,0.45),transparent_40%,transparent_75%,rgba(3,5,12,0.35))]"
    />

    {/* Mobile Overlay */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 bg-[#03050c]/60 lg:hidden"
    />

    {/* Banner Content */}
    <div className="relative mx-auto grid w-full max-w-360 gap-8 px-5 py-10 sm:px-8 sm:py-14 lg:min-h-100 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12 lg:px-12 lg:py-12 xl:min-h-110">

      {/* LEFT — Content */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 flex max-w-xl flex-col justify-center"
      >

        <SectionLabel dark>Key Features</SectionLabel>

        <h2 className="mt-5 text-3xl font-semibold leading-[1.1] tracking-[-0.055em] sm:text-4xl lg:text-5xl">
          Built for Speed,
          <br />

          <span className="bg-linear-to-r from-blue-800 via-blue-500 to-blue-300 bg-clip-text text-transparent">
            Reliability and Scale.
          </span>
        </h2>

        <p className="mt-5 max-w-md text-sm leading-7 text-slate-300 sm:text-base">
          Infrastructure designed to support the development,
          deployment, and operation of algorithmic trading
          strategies within a connected ecosystem.
        </p>

        {/* Explore Features Button */}
        <div className="mt-7">
          <a
            href="#algo-features"
            className="group inline-flex min-h-12 items-center justify-center gap-4 rounded-lg border border-blue-400/20 bg-linear-to-r from-blue-800 to-blue-400 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_5px_25px_rgba(109,40,217,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_35px_rgba(109,40,217,0.4)]"
          >
            Explore Features

            <LuArrowRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
        </div>

      </motion.div>

      {/* RIGHT — Floating Highlights Panel */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.65, delay: 0.15 }}
        className="relative z-10 self-start"
      >

        <div className="grid grid-cols-2 overflow-hidden rounded-xl border border-blue-300/15 bg-[#101020]/65 p-2 shadow-[0_8px_40px_rgba(0,0,0,0.25)] backdrop-blur-xl sm:grid-cols-4 sm:p-3">

          {algoHighlights.map(({ icon: Icon, label, value }, index) => (
            <div
              key={label}
              className={`relative flex min-w-0 flex-col justify-center gap-2 px-3 py-3 sm:px-4 ${
                index % 2 === 0
                  ? "border-r border-white/10"
                  : ""
              } ${
                index < 2
                  ? "border-b border-white/10 sm:border-b-0"
                  : ""
              } ${
                index === 1
                  ? "sm:border-r sm:border-white/10"
                  : ""
              }`}
            >

              <div className="flex items-center gap-2">
                <Icon
                  size={17}
                  strokeWidth={1.8}
                  className="shrink-0 text-blue-400"
                />

                <span className="text-[11px] font-medium text-slate-400 sm:text-xs">
                  {label}
                </span>
              </div>

              <p className="text-base font-semibold tracking-tight text-white xl:text-xl">
                {value}
              </p>

            </div>
          ))}

        </div>

      </motion.div>

    </div>
  </div>


  {/* =========================================
      FEATURE CARDS GRID
  ========================================= */}

  <div
    id="algo-features"
    className="relative isolate scroll-mt-24 overflow-hidden bg-[#fafaff]"
  >

    {/* Subtle Background Gradient */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(124,58,237,0.04),transparent_65%)]"
    />

    <div className="relative mx-auto w-full max-w-360 px-5 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-12">

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">

        {algoFeatures.map(
          ({ icon: Icon, title, description }, index) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: (index % 4) * 0.08,
              }}
              className="group relative isolate flex h-full flex-col overflow-hidden rounded-xl border border-[#eae7f3] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-blue-300/70 hover:shadow-[0_12px_35px_rgba(109,40,217,0.07)] sm:p-6"
            >

              {/* Hover Background Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,rgba(124,58,237,0.06),transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />

              {/* Feature Icon */}
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-linear-to-br from-blue-100 to-blue-200 text-[#6200ff] transition-all duration-300 group-hover:border-blue-600 group-hover:from-blue-800 group-hover:to-[#6200ff] group-hover:text-white">

                <Icon
                  size={24}
                  strokeWidth={1.8}
                  className="transition-transform duration-300 group-hover:scale-110"
                />

              </div>

              {/* Feature Content */}
              <div className="mt-4">

                <h3 className="text-[15px] font-semibold leading-snug tracking-tight text-[#111116] transition-colors duration-300 group-hover:text-blue-700 sm:text-base">
                  {title}
                </h3>

                <p className="mt-2 text-[13px] leading-6 text-slate-500 sm:text-sm">
                  {description}
                </p>

              </div>

            </motion.article>
          )
        )}

      </div>

    </div>
  </div>

</section>
      {/* INFRASTRUCTURE FLOW */}
      <section
        id="infrastructure"
        className="scroll-mt-24 border-y border-slate-200/70 bg-white/60 py-14 sm:py-16 lg:py-20"
      >
        <div className="mx-auto w-full max-w-360 px-5 sm:px-8 lg:px-12">
          <Reveal className="max-w-3xl">
            <SectionLabel>System architecture</SectionLabel>

            <h2 className="mt-5 text-3xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-4xl lg:text-5xl">
              From Raw Data
              <br />
              to <span className={gradientText}>System Intelligence.</span>
            </h2>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
              A modular way to think about the components behind a trading
              infrastructure platform. Actual integrations and execution
              capabilities depend on implementation.
            </p>
          </Reveal>

          <div className="relative mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {infrastructure.map(
              ({ number, icon: Icon, title, description }, index) => (
                <motion.article
                  key={number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: index * 0.07 }}
                  className="relative rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <Icon size={22} strokeWidth={1.7} />
                    </span>

                    <span className="text-[10px] font-semibold tracking-widest text-slate-400">
                      {number}
                    </span>
                  </div>

                  <h3 className="mt-5 text-base font-semibold">{title}</h3>

                  <p className="mt-2 text-xs leading-6 text-slate-600 sm:text-sm">
                    {description}
                  </p>

                  {index < infrastructure.length - 1 && (
                    <ArrowRight
                      size={16}
                      className="absolute -right-2.5 top-1/2 z-10 hidden text-blue-500 lg:block"
                    />
                  )}
                </motion.article>
              ),
            )}
          </div>

          <div className="mt-5 flex items-center gap-3 rounded-xl border border-blue-100 bg-blue-50/70 p-4 sm:p-5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600">
              <Network size={21} />
            </span>

            <p className="text-xs leading-6 text-slate-600 sm:text-sm">
              <span className="font-semibold text-slate-900">
                Designed as connected components.
              </span>{" "}
              The goal is to keep the architecture modular, observable, and
              adaptable as requirements evolve.
            </p>
          </div>
        </div>
      </section>

      {/* DARK ENGINEERING SECTION */}
      <section className="relative isolate overflow-hidden bg-[#070811] py-14 text-white sm:py-16 lg:py-20">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_78%_42%,rgba(109,40,217,0.24),transparent_45%)]"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-15 bg-[linear-gradient(rgba(139,130,255,0.16)_1px,transparent_1px),linear-gradient(90deg,rgba(139,130,255,0.16)_1px,transparent_1px)] bg-size-[44px_44px]"
        />

        <div className="relative mx-auto grid w-full max-w-360 gap-9 px-5 sm:px-8 md:grid-cols-[1fr_0.85fr] md:items-center lg:gap-16 lg:px-12">
          <Reveal className="max-w-xl">
            <SectionLabel dark>Engineering principles</SectionLabel>

            <h2 className="mt-5 text-3xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-4xl lg:text-5xl">
              Reliability Is
              <br />
              Part of the <span className="bg-linear-to-r from-blue-800 to-blue-300 bg-clip-text text-transparent">Strategy.</span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-300 sm:text-base">
              Infrastructure must be designed with operational behaviour in
              mind. We focus on the engineering foundations that make complex
              data workflows easier to understand, maintain, and evolve.
            </p>
          </Reveal>

          <div className="space-y-3">
            {principles.map(({ icon: Icon, title, description }, index) => (
              <motion.article
                key={title}
                initial={{ opacity: 0, x: 15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.07 }}
                className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.035] p-4 transition-colors hover:border-blue-400/30 sm:p-5"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-300">
                  <Icon size={21} strokeWidth={1.6} />
                </span>

                <div>
                  <h3 className="text-sm font-semibold sm:text-base">
                    {title}
                  </h3>

                  <p className="mt-2 text-xs leading-6 text-slate-400 sm:text-sm">
                    {description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ROADMAP / DEVELOPMENT STATUS */}
      <section className="py-14 sm:py-16 lg:py-20">
        <div className="mx-auto grid w-full max-w-360 gap-8 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-14 lg:px-12">
          <Reveal className="max-w-xl">
            <SectionLabel>Development direction</SectionLabel>

            <h2 className="mt-5 text-3xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-4xl">
              Building the
              <br />
              <span className={gradientText}>Foundations First.</span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              The focus is on establishing a clear technical foundation before
              expanding the platform. Data pipelines, modular processing,
              monitoring, and responsible system design are useful building
              blocks for a more complete trading infrastructure.
            </p>
          </Reveal>

          <div className="space-y-0">
            {[
              {
                number: "01",
                title: "Infrastructure foundations",
                description:
                  "Define core architecture, data models, and processing boundaries.",
              },
              {
                number: "02",
                title: "Research and validation",
                description:
                  "Evaluate technical approaches and validate system behaviour with suitable test data.",
              },
              {
                number: "03",
                title: "Integration and evolution",
                description:
                  "Explore additional components and integrations as requirements and validation mature.",
              },
            ].map((item, index) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, x: 12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="relative flex gap-4 pb-7 last:pb-0 sm:gap-5"
              >
                <div className="flex flex-col items-center">
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                      index === 0
                        ? "bg-blue-600 text-white"
                        : "border border-blue-200 bg-blue-50 text-blue-700"
                    }`}
                  >
                    {item.number}
                  </span>

                  {index < 2 && (
                    <span className="mt-2 w-px flex-1 bg-blue-200" />
                  )}
                </div>

                <div className="pb-1">
                  <h3 className="text-base font-semibold">{item.title}</h3>

                  <p className="mt-2 text-xs leading-6 text-slate-600 sm:text-sm">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

{/* CTA */}
<section className="relative isolate overflow-hidden bg-[#05050d] py-14 text-white sm:py-16 lg:py-20">

  {/* Background Image */}
  <div className="pointer-events-none absolute inset-0 -z-20">
    <Image
      src="/images/common/cta-bg.png"
      alt=""
      fill
      sizes="100vw"
      className="object-cover object-right"
    />
  </div>

  {/* Left Gradient Fade */}
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-r from-[#05050d] via-[#05050d]/75 to-transparent"
  />

  {/* Top and Bottom Fade */}
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgba(5,5,13,0.35),transparent_40%,transparent_70%,rgba(5,5,13,0.4))]"
  />

  {/* Subtle Purple Glow */}
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_85%_100%,rgba(109,40,217,0.18),transparent_55%)]"
  />

  {/* Mobile Overlay */}
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 -z-10 bg-[#05050d]/50 md:hidden"
  />

  {/* CTA Content */}
  <div className="relative mx-auto flex w-full max-w-360 flex-col gap-8 px-5 sm:px-8 md:flex-row md:items-center md:justify-between lg:min-h-55 lg:gap-12 lg:px-12">

    {/* LEFT — Content */}
    <Reveal className="max-w-2xl">

      <SectionLabel dark>
        Explore Axeiro Algo
      </SectionLabel>

      <h2 className="mt-5 text-3xl font-semibold leading-[1.1] tracking-[-0.055em] sm:text-4xl lg:text-5xl">
        Interested in
        <br />

        <span className="bg-linear-to-r from-blue-800 via-blue-500 to-blue-300 bg-clip-text text-transparent">
          Trading Infrastructure?
        </span>
      </h2>

      <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
        Connect with us to discuss the vision, technical direction, or
        potential collaboration opportunities.
      </p>

    </Reveal>

    {/* RIGHT — CTA Button */}
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.15 }}
      className="shrink-0"
    >

      <Link
        href="/contact?interest=axeiro-algo"
        className="group inline-flex min-h-13 w-full items-center justify-center gap-4 rounded-lg border border-blue-400/25 bg-linear-to-r from-blue-600 to-[#6200ff] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_5px_25px_rgba(109,40,217,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:from-blue-500 hover:to-[#731aff] hover:shadow-[0_8px_35px_rgba(109,40,217,0.35)] sm:w-fit"
      >
        Talk to Our Team

        <LuArrowRight
          size={18}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      </Link>

    </motion.div>

  </div>
</section>
    </main>
  );
}
