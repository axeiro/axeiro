
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Cloud,
  ShieldCheck,
  ShoppingCart,
  ChartNoAxesColumn,
  Box,
  Layers3,
  Network,
  Cpu,
  Code2,
  Workflow,
  Sparkles,
} from "lucide-react";

import SectionLabel from "../components/SectionLabel";
import { LuArrowRight } from "react-icons/lu";

const products = [
  {
    number: "01",
    name: "Axeiro Cloud",
    category: "CLOUD & PLATFORM",
    tagline: "Infrastructure for the next generation of applications.",
    description:
      "A cloud orchestration platform designed to simplify application deployment, container workflows, and infrastructure management.",
    status: "In Development",
    tone: "blue",
    icon: Cloud,
    image: "/images/products/Neon Cloud Data Center Cityscape.png",
    href: "/products/cloud",
    capabilities: [
      "Application deployment",
      "Container workflows",
      "Cloud infrastructure",
    ],
  },
  {
    number: "02",
    name: "Axeiro Safety",
    category: "SMART SAFETY INFRASTRUCTURE",
    tagline: "Intelligence that helps protect people and places.",
    description:
      "Axeiro Smart Safety Infrastructure combines edge AI, connected devices, and cloud intelligence to support safety use cases across people, industry, and cities.",
    status: "Prototype",
    tone: "emerald",
    icon: ShieldCheck,
    image: "/images/products/asi.png",
    href: "/products/safety",
    capabilities: [
      "Edge AI and sensing",
      "Connected safety devices",
      "Event-driven alerts",
    ],
  },
  {
    number: "03",
    name: "Axeiro ElectraMart",
    category: "COMMERCE & INDUSTRY",
    tagline: "A smarter way to connect products and businesses.",
    description:
      "A commerce platform focused on electrical and industrial products, bringing product discovery and purchasing workflows into one experience.",
    status: "Building",
    tone: "amber",
    icon: ShoppingCart,
    image: "/images/products/electramart.png",
    href: "/products/electramart",
    capabilities: [
      "Product discovery",
      "Commerce workflows",
      "Industrial catalogues",
    ],
  },
  {
    number: "04",
    name: "Axeiro Algo",
    category: "TRADING INFRASTRUCTURE",
    tagline: "Engineering the systems behind data-driven strategies.",
    description:
      "A trading infrastructure initiative exploring the backend systems, data workflows, and engineering foundations needed for algorithmic trading.",
    status: "R&D",
    tone: "rose",
    icon: ChartNoAxesColumn,
    image: "/images/products/algo.png",
    href: "/products/algo",
    capabilities: [
      "Trading system foundations",
      "Data processing workflows",
      "Backend infrastructure",
    ],
  },
  {
    number: "05",
    name: "Axeiro Forge",
    category: "DEVELOPER TOOLS",
    tagline: "Tools that turn complex engineering into a clearer workflow.",
    description:
      "A developer tools initiative exploring ways to make building, testing, and shipping software and hardware systems more accessible.",
    status: "Concept",
    tone: "blue",
    icon: Box,
    image: "/images/products/forge.png",
    href: "/products/forge",
    capabilities: [
      "Developer workflows",
      "Engineering tools",
      "Build and test foundations",
    ],
  },
];

const ecosystem = [
  {
    icon: Layers3,
    title: "Product Engineering",
    description: "Purpose-built products designed around real-world needs.",
  },
  {
    icon: Network,
    title: "Connected Infrastructure",
    description: "Systems that connect devices, applications, and services.",
  },
  {
    icon: Cpu,
    title: "Intelligent Systems",
    description: "Practical applications of automation, data, and AI.",
  },
  {
    icon: Code2,
    title: "Developer Experience",
    description: "Tools and platforms that simplify complex workflows.",
  },
];

const statusStyles = {
  blue: {
    icon: "border-blue-400/15 bg-blue-500/10 text-blue-400",
    badge: "border-blue-400/20 bg-blue-500/10 text-blue-400",
    glow: "from-blue-500/15",
    dot: "bg-blue-400",
  },

  violet: {
    icon: "border-violet-400/15 bg-violet-500/10 text-violet-400",
    badge: "border-violet-400/20 bg-violet-500/10 text-violet-400",
    glow: "from-violet-500/15",
    dot: "bg-violet-400",
  },

  emerald: {
    icon: "border-emerald-400/15 bg-emerald-500/10 text-emerald-400",
    badge: "border-emerald-400/20 bg-emerald-500/10 text-emerald-400",
    glow: "from-emerald-500/15",
    dot: "bg-emerald-400",
  },

  amber: {
    icon: "border-amber-400/15 bg-amber-500/10 text-amber-400",
    badge: "border-amber-400/20 bg-amber-500/10 text-amber-400",
    glow: "from-amber-500/15",
    dot: "bg-amber-400",
  },

  coral: {
    icon: "border-orange-400/15 bg-orange-500/10 text-orange-400",
    badge: "border-orange-400/20 bg-orange-500/10 text-orange-400",
    glow: "from-orange-500/15",
    dot: "bg-orange-400",
  },
};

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

const gradientText =
  "bg-linear-to-r from-blue-800 via-blue-500 to-cyan-400 bg-clip-text text-transparent";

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

function ProductCard({ product, index = 0 }) {
  const Icon = product.icon;
  const style = statusStyles[product.tone] ?? statusStyles.blue;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.5,
        delay: index * 0.06,
      }}
      whileHover={{ y: -5 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#252235] bg-[#08080c] transition-colors duration-300 hover:border-violet-500/40 hover:shadow-[0_12px_50px_rgba(99,54,245,0.08)]"
    >

      {/* Product Visual */}
      <div className="relative isolate aspect-[1.4/1] w-full shrink-0 overflow-hidden">

        {/* Background Gradient */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#1b1535_0%,#10101c_55%,#08080c_100%)]"
        />

        {/* Product Specific Glow */}
        <div
          aria-hidden="true"
          className={`absolute inset-0 bg-linear-to-br ${style.glow} via-transparent to-transparent`}
        />

        {/* Product Icon */}
        {Icon && (
          <span
            className={`absolute left-5 top-5 z-30 flex h-11 w-11 items-center justify-center rounded-full border backdrop-blur-md ${style.icon}`}
          >
            <Icon
              size={20}
              strokeWidth={1.7}
              aria-hidden="true"
            />
          </span>
        )}

        {/* Product Number */}
        <span className="absolute right-5 top-6 z-30 text-[10px] font-medium tracking-[0.16em] text-slate-500">
          AXEIRO / {product.number}
        </span>

        {/* Decorative Outer Circle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet-400/10"
        />

        {/* Decorative Inner Circle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[52%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet-400/10"
        />

        {/* Product Image */}
        <Link
          href={product.href}
          aria-label={`Explore ${product.name}`}
          className="absolute inset-0 z-10 block"
        >
          <Image
            src={product.image}
            alt={`${product.name} product visual`}
            fill
            sizes="(max-width: 639px) 90vw, (max-width: 1279px) 45vw, 33vw"
            className="object-contain object-center transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          />
        </Link>

        {/* Bottom Image Fade */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[30%] bg-linear-to-t from-[#08080c] via-[#08080c]/40 to-transparent"
        />

      </div>

      {/* Product Content */}
      <div className="relative z-20 flex flex-1 flex-col px-5 pb-5 sm:px-6 sm:pb-6">

        {/* Product Category */}
        <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#a078ff]">
          {product.category}
        </p>

        {/* Product Name */}
        <Link
          href={product.href}
          className="mt-3 w-fit"
        >
          <h3 className="text-xl font-semibold tracking-[-0.04em] text-white transition-colors duration-300 group-hover:text-violet-300 sm:text-2xl">
            {product.name}
          </h3>
        </Link>

        {/* Product Tagline */}
        <p className="mt-2 text-sm font-medium leading-6 text-[#dedee5]">
          {product.tagline}
        </p>

        {/* Product Description */}
        <p className="mt-3 text-[13px] leading-[1.8] text-[#a1a1aa] sm:text-sm">
          {product.description}
        </p>

        {/* Product Capabilities */}
        <div className="mt-5 border-t border-white/[0.07] pt-5">

          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500">
            Key Capabilities
          </p>

          <ul className="space-y-2.5">
            {product.capabilities.map((capability) => (
              <li
                key={capability}
                className="flex items-start gap-2.5 text-xs leading-5 text-[#b4b4bf]"
              >
                <span
                  className={`mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full ${style.dot}`}
                />

                {capability}
              </li>
            ))}
          </ul>

        </div>

        {/* Card Footer */}
        <div className="mt-auto pt-6">
          <div className="flex items-center justify-between gap-3 border-t border-white/[0.07] pt-5">

            {/* Product Status */}
            <span
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[10px] font-medium tracking-wide ${style.badge}`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-current" />

              {product.status}
            </span>

            {/* Explore Product */}
            <Link
              href={product.href}
              aria-label={`Explore ${product.name}`}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#39334d] bg-[#14121f] text-white transition-all duration-300 hover:border-violet-500 hover:bg-[#6336f5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500"
            >
              <ArrowRight
                size={17}
                strokeWidth={1.8}
                className="transition-transform duration-300 group-hover:translate-x-0.5"
              />
            </Link>

          </div>
        </div>

      </div>
    </motion.article>
  );
}

export default function ProductsPage() {
  return (
    <main className="overflow-hidden bg-[#fcfbfa] text-[#111116]">
      {/* HERO */}
<section className="relative isolate overflow-hidden border-b border-slate-200/70 bg-white">

  {/* Background */}
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_45%,rgba(124,58,237,0.08),transparent_45%),linear-gradient(120deg,#ffffff_0%,#ffffff_45%,#f8f6ff_100%)]"
  />

  <div className="relative mx-auto grid w-full max-w-360 grid-cols-1 items-center gap-8 px-5 py-14 sm:px-8 sm:py-16 lg:min-h-[620px] lg:grid-cols-[1fr_1fr] lg:gap-0 lg:px-12 lg:py-16">

    {/* Left Content */}
    <motion.div
      initial="hidden"
      animate="visible"
      variants={reveal}
      className="relative z-20 max-w-3xl"
    >
      <SectionLabel>
        Explore the Axeiro ecosystem
      </SectionLabel>

      <h1 className="mt-6 text-[clamp(2.8rem,5vw,5rem)] font-semibold leading-[1.06] tracking-[-0.065em] text-[#111116]">
        Five Products.
        <br />
        One{" "}
        <span className={gradientText}>
          Bigger Vision.
        </span>
      </h1>

      <p className="mt-6 max-w-xl text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
        We are building technology across cloud infrastructure, smart
        safety, commerce, trading systems, and developer tools. Each
        product addresses a different challenge, connected by one
        ambition: practical technology that creates real-world value.
      </p>

      {/* CTA Buttons */}
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="#our-products"
          className="group inline-flex min-h-11 items-center gap-3 rounded-lg bg-[#111116] px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#6336f5]"
        >
          Explore Our Products

          <ArrowRight
            size={15}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>

        <Link
          href="/contact"
          className="inline-flex min-h-11 items-center rounded-lg border border-slate-200 bg-white/80 px-5 py-3 text-sm font-semibold text-slate-800 transition-all duration-300 hover:border-violet-300 hover:text-[#6336f5]"
        >
          Partner With Us
        </Link>
      </div>

      
      {/* Product Categories */}
      <div className="mt-9 flex max-w-xl flex-wrap items-center gap-x-6 gap-y-3 border-t border-slate-200/80 pt-5 text-xs text-slate-500">
        <span className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-blue-500" />
          Cloud & Platform
        </span>

        <span className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          Smart Safety
        </span>

        <span className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-amber-500" />
          Commerce & Industry
        </span>
      </div>
    </motion.div>

    {/* Right Side — Ecosystem Visual */}
    <motion.div
      initial={{ opacity: 0, x: 25, scale: 0.98 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{
        duration: 0.8,
        delay: 0.15,
        ease: "easeOut",
      }}
      className="relative flex h-full w-full items-center justify-center lg:justify-end"
    >
      
      {/* Subtle background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[15%] rounded-full bg-violet-400/10 blur-[100px]"
      />

      {/* Image Container */}
<div className="relative h-85 w-full sm:h-120 lg:h-135 xl:h-150">

  {/* Outer Circle */}
  <div
    aria-hidden="true"
    className="absolute lg:left-1/2 top-0 lg:top-1/3 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full border border-blue-200/40 sm:h-110 sm:w-110"
  />

  {/* Inner Circle */}
  <div
    aria-hidden="true"
    className="absolute lg:left-1/2 top-0 lg:top-1/3 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-blue-200/30 sm:h-85 sm:w-85"
  />

  {/* Product Image */}
  <Image
    src="/images/common/product.png"
    alt="Axeiro's connected product ecosystem"
    fill
    priority
    sizes="(max-width: 1023px) 95vw, 50vw"
    className="object-contain object-center lg:object-top"
  />

</div>
    </motion.div>

  </div>
</section>

{/* PRODUCTS OVERVIEW */}
<section
  id="our-products"
  className="relative isolate scroll-mt-24 overflow-hidden bg-black py-14 sm:py-16 lg:py-20"
>
  {/* Background Glow */}
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(99,54,245,0.07),transparent_50%)]"
  />

  <div className="relative mx-auto w-full max-w-360 px-5 sm:px-8 lg:px-12">

    {/* Section Header */}
    <Reveal className="mb-9 grid grid-cols-1 gap-5 lg:mb-12 lg:grid-cols-[1.4fr_1fr] lg:items-end">

      {/* Left Content */}
      <div>
        <div className="inline-flex items-center gap-2 rounded-full border border-white/5 bg-[#17171f] px-3 py-1.5">
          <span className="h-2 w-2 rounded-full bg-violet-500 shadow-[0_0_12px_#8b5cf6]" />

          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-300">
            Our Products
          </span>
        </div>

        <h2 className="mt-5 text-3xl font-semibold leading-[1.15] tracking-[-0.055em] text-white sm:text-4xl lg:text-5xl">
          Built for Different Challenges.
          <br className="hidden sm:block" />

          <span className="text-[#8b36ff]">
            Connected by Vision.
          </span>
        </h2>
      </div>

      {/* Right Content */}
      <div className="lg:pb-1">
        <p className="max-w-xl text-sm leading-7 text-[#a1a1aa] sm:text-base">
          Explore the product lines we are developing. Each has its own
          focus, roadmap, and dedicated product experience.
        </p>
      </div>

    </Reveal>

    {/* Product Grid */}
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {products.map((product, index) => (
        <ProductCard
          key={product.name}
          product={product}
          index={index}
        />
      ))}
    </div>

  </div>
</section>

      {/* SHARED ECOSYSTEM */}
      <section className="border-y border-slate-200/10 bg-[#090910] py-14 text-white sm:py-16 lg:py-20">
        <div className="mx-auto w-full max-w-360 px-5 sm:px-8 lg:px-12">
          <Reveal className="max-w-3xl">
            <SectionLabel dark>The bigger picture</SectionLabel>

            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.055em] sm:text-4xl lg:text-5xl">
              One Ecosystem.
              <br />
              <span className="bg-linear-to-r from-blue-800 via-blue-500 to-blue-200 bg-clip-text text-transparent">
                Multiple Possibilities.
              </span>
            </h2>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
              Our product portfolio spans software, infrastructure, connected
              systems, and developer experience. We approach each domain with
              a focus on useful products, thoughtful engineering, and
              long-term potential.
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {ecosystem.map(({ icon: Icon, title, description }, index) => (
              <motion.article
                key={title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.07 }}
                className="rounded-2xl border border-white/10 bg-white/[0.035] p-5 transition-colors duration-300 hover:border-blue-400/40 hover:bg-white/[0.06] sm:p-6"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-300">
                  <Icon size={22} strokeWidth={1.6} />
                </span>

                <h3 className="mt-5 text-base font-semibold">{title}</h3>

                <p className="mt-2 text-xs leading-6 text-slate-400 sm:text-sm">
                  {description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* DEVELOPMENT STAGES */}
      <section className="py-14 sm:py-16 lg:py-20">
        <div className="mx-auto w-full max-w-360 px-5 sm:px-8 lg:px-12">
          <Reveal className="max-w-3xl">
            <SectionLabel>Where we are</SectionLabel>

            <h2 className="mt-5 text-3xl font-semibold tracking-[-0.055em] sm:text-4xl">
              Progress Over Promises.
            </h2>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
              Our products are at different stages of development. We focus on
              building, validating, and improving them as they move toward
              practical use.
            </p>
          </Reveal>

          <div className="mt-9 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                label: "IN DEVELOPMENT",
                title: "Building foundations",
                description:
                  "Developing core workflows, architecture, and product foundations.",
                tone: "blue",
              },
              {
                label: "PROTOTYPE & BUILDING",
                title: "Testing ideas in practice",
                description:
                  "Exploring prototypes and validating product concepts and technical approaches.",
                tone: "emerald",
              },
              {
                label: "R&D & CONCEPT",
                title: "Exploring what's possible",
                description:
                  "Researching opportunities and defining potential product directions.",
                tone: "amber",
              },
            ].map((stage, index) => (
              <motion.article
                key={stage.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.07 }}
                className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-7"
              >
                <span
                  className={`inline-flex rounded-full px-3 py-1.5 text-[9px] font-semibold tracking-[0.08em] ${
                    stage.tone === "blue"
                      ? "bg-blue-50 text-blue-700"
                      : stage.tone === "emerald"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-amber-50 text-amber-700"
                  }`}
                >
                  {stage.label}
                </span>

                <h3 className="mt-5 text-xl font-semibold tracking-tight">
                  {stage.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {stage.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

{/* CTA */}
<section className="relative isolate overflow-hidden bg-[#050914] py-14 text-white sm:py-16 lg:py-20">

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
    className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-r from-[#050914] via-[#050914]/75 to-transparent"
  />

  {/* Top and Bottom Fade */}
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgba(5,9,20,0.35),transparent_40%,transparent_70%,rgba(5,9,20,0.4))]"
  />

  {/* Subtle Blue Glow */}
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_85%_100%,rgba(37,99,235,0.15),transparent_55%)]"
  />

  {/* Mobile Overlay */}
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 -z-10 bg-[#050914]/50 md:hidden"
  />

  {/* CTA Content */}
  <div className="relative mx-auto flex w-full max-w-360 flex-col gap-8 px-5 sm:px-8 md:flex-row md:items-center md:justify-between lg:min-h-55 lg:gap-12 lg:px-12">

    {/* LEFT — Content */}
    <Reveal className="max-w-3xl">

      <SectionLabel dark>
        Build with Axeiro
      </SectionLabel>

      <h2 className="mt-5 text-3xl font-semibold leading-[1.12] tracking-[-0.055em] sm:text-4xl lg:text-5xl">
        Have a product idea?
        <br />

        <span className="bg-linear-to-r from-blue-500 via-blue-400 to-cyan-300 bg-clip-text text-transparent">
          Let&apos;s build something meaningful.
        </span>
      </h2>

      <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
        Whether you&apos;re exploring a product, a technical collaboration,
        or an engineering challenge, we&apos;d like to hear from you.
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
        href="/contact"
        className="group inline-flex min-h-13 w-full items-center justify-center gap-4 rounded-lg border border-blue-400/25 bg-linear-to-r from-blue-600 to-blue-700 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_5px_25px_rgba(37,99,235,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:from-blue-500 hover:to-blue-600 hover:shadow-[0_8px_35px_rgba(37,99,235,0.35)] sm:w-fit"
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
