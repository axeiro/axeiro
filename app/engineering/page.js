
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Cloud,
  BrainCircuit,
  Server,
  Activity,
  Users,
  Cuboid,
  Settings,
  MessageSquareMore,
  FileText,
  Code2,
  Rocket,
  ChartNoAxesColumnIncreasing,
  ShieldCheck,
  Zap,
  Target,
  Handshake,
  Layers3,
  Network,
  Database,
  Workflow,
  Check,
  Lightbulb
} from "lucide-react";
import { FaNode , FaPython , FaJava , FaReact, FaDocker} from "react-icons/fa";
import SectionLabel from "../components/SectionLabel";
import { RiNextjsLine , RiTailwindCssFill } from "react-icons/ri";
import { SiApachekafka, SiMongodb, SiRabbitmq, SiSocketdotio } from "react-icons/si";
import { DiGoogleCloudPlatform, DiMysql } from "react-icons/di";
import { FaAws } from "react-icons/fa";
import { DiRedis } from "react-icons/di";
const services = [
  {
    icon: Boxes,
    title: "Product Engineering",
    description:
      "Turn your idea into a production-ready product with a strong technical foundation.",
  },
  {
    icon: Cloud,
    title: "Cloud & Platform Engineering",
    description:
      "Scalable infrastructure, deployment automation, and DevOps.",
  },
  {
    icon: BrainCircuit,
    title: "AI & Automation",
    description:
      "AI systems, automation, and intelligent workflows tailored to your business.",
  },
  {
    icon: Server,
    title: "Backend & APIs",
    description:
      "Robust, secure, and scalable backend systems and real-time APIs.",
  },
  {
    icon: Activity,
    title: "Real-Time Systems",
    description:
      "Event-driven architecture, streaming, and real-time applications.",
  },
  {
    icon: Users,
    title: "Dedicated Engineering Teams",
    description:
      "Long-term teams to work on your product roadmap.",
  },
  {
    icon: Cuboid,
    title: "Technical Consulting",
    description:
      "Architecture reviews, technology selection, and system design.",
  },
  {
    icon: Settings,
    title: "Maintenance & Support",
    description:
      "Ongoing support, feature development, and infrastructure management.",
  },
];

const process = [
  {
    icon: MessageSquareMore,
    number: "01",
    title: "Understand",
    description: "Learn about your goals, challenges, and requirements.",
  },
  {
    icon: FileText,
    number: "02",
    title: "Plan",
    description: "Define scope, architecture, and roadmap.",
  },
  {
    icon: Code2,
    number: "03",
    title: "Build",
    description: "Develop, test, and iterate with regular updates.",
  },
  {
    icon: Rocket,
    number: "04",
    title: "Deploy",
    description: "Launch with confidence and proper infrastructure.",
  },
  {
    icon: ChartNoAxesColumnIncreasing,
    number: "05",
    title: "Scale",
    description: "Monitor, improve, and support long-term growth.",
  },
];

const technologyGroups = [
  {
    title: "Backend",
    technologies: [
      { name: "Node.js", icon: "node" },
      { name: "Python", icon: "python" },
      { name: "Java", icon: "java" },
    ],
  },
  {
    title: "Frontend",
    technologies: [
      { name: "React", icon: "react" },
      { name: "Next.js", icon: "next" },
      { name: "Tailwind", icon: "tailwind" },
    ],
  },
  {
    title: "Databases",
    technologies: [
      { name: "MongoDB", icon: "mongo" },
      { name: "MySQL", icon: "mysql" },
      { name: "Redis", icon: "redis" },
    ],
  },
  {
    title: "Cloud & DevOps",
    technologies: [
      { name: "AWS", icon: "aws" },
      { name: "GCP", icon: "gcp" },
      { name: "Docker", icon: "docker" },
    ],
  },
  {
    title: "Messaging & Streaming",
    technologies: [
      { name: "Kafka", icon: "kafka" },
      { name: "RabbitMQ", icon: "rabbit" },
      { name: "Socket.IO", icon: "socket" },
    ],
  },
];

const technologyColors = {
  node: "text-green-600",
  python: "text-sky-600",
  java: "text-red-500",
  react: "text-cyan-500",
  next: "text-black",
  tailwind: "text-cyan-500",
  mongo: "text-green-600",
  mysql: "text-sky-700",
  redis: "text-red-500",
  aws: "text-amber-600",
  gcp: "text-blue-500",
  docker: "text-sky-500",
  kafka: "text-slate-800",
  rabbit: "text-orange-500",
  socket: "text-red-500",
};

const technologyIcons = {
  node: FaNode,
  python: FaPython,
  java: FaJava,
  react: FaReact,
  next: RiNextjsLine,
  tailwind: RiTailwindCssFill,
  mongo: SiMongodb,
  mysql: DiMysql,
  redis: DiRedis,
  aws: FaAws,
  gcp: DiGoogleCloudPlatform,
  docker: FaDocker,
  kafka: SiApachekafka,
  rabbit: SiRabbitmq,
  socket: SiSocketdotio,
};

const principles = [
  {
    icon: Cuboid,
    title: "Product-Focused",
    description:
      "We think beyond code and focus on real-world outcomes.",
  },
  {
    icon: Zap,
    title: "Technical Excellence",
    description:
      "Clean architecture, best practices, and modern tools.",
  },
  {
    icon: Users,
    title: "Collaborative Approach",
    description:
      "Transparent communication and close collaboration.",
  },
  {
    icon: ShieldCheck,
    title: "Reliable & Long-Term",
    description:
      "We aim to be a long-term technology partner, not just a vendor.",
  },
];

const reveal = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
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

function ServiceCard({ service, index }) {
  const Icon = service.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.4, delay: index * 0.04 }}
      whileHover={{ y: -3 }}
      className="group relative flex min-h-47.5 flex-col rounded-xl border border-slate-200/80 bg-white p-4 transition-colors duration-300 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-950/4 sm:min-h-51.25 sm:p-5"
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-800 transition-colors group-hover:bg-blue-800 group-hover:text-white">
        <Icon size={23} strokeWidth={1.7} />
      </span>

      <h3 className="mt-3 pr-3 text-sm font-semibold leading-snug tracking-tight sm:text-base">
        {service.title}
      </h3>

      <p className="mt-2 pb-5 text-xs leading-[1.55] text-slate-600 sm:text-[13px]">
        {service.description}
      </p>

      <span className="absolute bottom-3 right-3 flex h-7 w-7 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition-all group-hover:border-blue-600 group-hover:bg-blue-800 group-hover:text-white">
        <ArrowUpRight size={14} />
      </span>
    </motion.article>
  );
}

function TechnologyCard({ group }) {
  return (
    <div className="rounded-xl border border-slate-200/80 bg-white p-4 sm:p-4">
      <h3 className="text-xs font-semibold text-slate-800">
        {group.title}
      </h3>

      <div className="mt-4 grid grid-cols-3 gap-2">
        {group.technologies.map((technology) => {
          const Icon = technologyIcons[technology.icon];

          return (
            <div
              key={technology.name}
              className="flex min-w-0 flex-col items-center gap-2 text-center"
              title={technology.name}
            >
              <Icon
                size={23}
                className={technologyColors[technology.icon]}
              />

              <span className="text-[9px] leading-tight text-slate-600 sm:text-[10px]">
                {technology.name}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function EngineeringPage() {
  return (
    <main className="overflow-hidden bg-[#fcfbfa] text-[#111116]">
{/* HERO */}
<section className="relative isolate overflow-hidden bg-black text-white">

  {/* Background Glow */}
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_40%,rgba(99,54,245,0.12),transparent_50%)]"
  />

  <div className="relative mx-auto w-full max-w-360 px-5 pb-8 pt-12 sm:px-8 sm:pb-10 sm:pt-16 lg:px-12 lg:pt-16">

    {/* Hero Main Content */}
    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-4">

      {/* Left Content */}
      <Reveal className="relative z-20 max-w-2xl">

        <SectionLabel dark>
          Engineering
        </SectionLabel>

        <h1 className="mt-6 text-[clamp(2.8rem,5vw,5rem)] font-semibold leading-[1.06] tracking-[-0.065em] text-white">
          From Ideas to
          <br />
          Real-
          <span className="bg-linear-to-r from-blue-800 via-blue-500 to-cyan-400 bg-clip-text text-transparent">
            World Systems.
          </span>
        </h1>

        <p className="mt-6 max-w-xl text-sm leading-7 text-[#a1a1aa] sm:text-base sm:leading-8">
          We partner with startups, businesses and organisations to
          design, build and scale software products, cloud
          infrastructure and AI-powered systems.
        </p>

        {/* CTA Buttons */}
        <div className="mt-8 flex flex-wrap gap-3">

          <Link
            href="/contact"
            className="group inline-flex min-h-11 items-center gap-3 rounded-lg bg-[#6336f5] px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#7548ff]"
          >
            Start a Project

            <ArrowRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>

          <Link
            href="/contact"
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:border-violet-400/50 hover:bg-white/[0.06]"
          >
            Talk to Our Team
          </Link>

        </div>
      </Reveal>

      {/* Right Side — Engineering Visual */}
      <motion.div
        initial={{ opacity: 0, x: 25, scale: 0.98 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{
          duration: 0.8,
          delay: 0.15,
          ease: "easeOut",
        }}
        className="relative isolate mx-auto w-full lg:max-w-none"
      >

        {/* Background Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[15%] rounded-full bg-violet-600/10 blur-[100px]"
        />

        {/* Image Container */}
        <div className="relative h-85 w-full overflow-hidden sm:h-110 lg:h-125 xl:h-140">

          {/* Engineering Image */}
          <Image
            src="/images/engineering/engineering-hero.png"
            alt="Software engineer working across development screens"
            fill
            priority
            sizes="100vw"
            className="z-10 object- object-center"
          />

          {/* Left Fade */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-20 hidden w-[18%] bg-linear-to-r from-black via-black/40 to-transparent lg:block"
          />

          {/* Bottom Fade */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[35%] bg-linear-to-t from-black via-black/60 to-transparent"
          />

          {/* Workflow Cards */}
          <div className="absolute inset-x-2 top-4 z-30 grid grid-cols-4 gap-2 sm:inset-x-6 sm:top-6 sm:gap-3">
            {[
              { icon: Lightbulb, title: "Idea" },
              { icon: Layers3, title: "Design" },
              { icon: Code2, title: "Build" },
              { icon: Cloud, title: "Deploy" },
            ].map(({ icon: Icon, title }, index) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.3 + index * 0.1,
                }}
                className="relative flex min-h-16 flex-col items-center justify-center gap-2 rounded-xl border border-violet-400/15 bg-[#151020]/70 p-2 backdrop-blur-xl transition-colors duration-300 hover:border-violet-400/40 sm:min-h-20"
              >
                <Icon
                  size={20}
                  strokeWidth={1.7}
                  className="text-[#a78bfa]"
                />

                <span className="text-[10px] font-medium text-slate-200 sm:text-xs">
                  {title}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Visual Caption */}
          <div className="absolute inset-x-5 bottom-5 z-30 sm:inset-x-7 sm:bottom-7">

            <p className="text-[10px] font-medium tracking-[0.18em] text-violet-400">
              IDEATE · ENGINEER · DELIVER
            </p>

            <p className="mt-2 max-w-sm text-lg font-semibold leading-tight tracking-[-0.035em] text-white sm:text-2xl">
              Engineering built around your goals.
            </p>

          </div>
        </div>
      </motion.div>
    </div>

    {/* Value Strip */}
    <div className="relative mt-8 grid grid-cols-2 gap-x-5 gap-y-6 border-t border-white/40 pt-6 sm:grid-cols-4 lg:mt-10 lg:gap-6 lg:pt-8">

      {[
        {
          icon: Cuboid,
          title: "Product Mindset",
          description: "Not just coding",
        },
        {
          icon: Workflow,
          title: "Scalable Architecture",
          description: "Built for growth",
        },
        {
          icon: Cloud,
          title: "Modern Technology",
          description: "Cloud, AI and more",
        },
        {
          icon: ShieldCheck,
          title: "End-to-End Support",
          description: "From idea to deployment",
        },
      ].map(({ icon: Icon, title, description }, index) => (
        <motion.div
          key={title}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.4,
            delay: index * 0.08,
          }}
          className="group flex items-center gap-3"
        >

          {/* Feature Icon */}
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-400/10 bg-violet-500/[0.07] transition-colors duration-300 group-hover:border-violet-400/30 group-hover:bg-violet-500/15">
            <Icon
              size={21}
              strokeWidth={1.7}
              className="text-[#a78bfa]"
            />
          </div>

          {/* Feature Content */}
          <div>
            <p className="text-xs font-semibold text-white sm:text-sm">
              {title}
            </p>

            <p className="mt-1 text-[10px] leading-5 text-[#a1a1aa] sm:text-xs">
              {description}
            </p>
          </div>

        </motion.div>
      ))}

    </div>
  </div>
</section>

      {/* SERVICES */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto w-full max-w-360 px-5 sm:px-8 lg:px-12">
          <Reveal className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <SectionLabel>What we do</SectionLabel>

              <h2 className="mt-4 text-3xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-4xl">
                Engineering Services
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600 sm:text-base">
                We provide end-to-end engineering services to help you go
                from idea to production — with a focus on quality, scalability
                and real-world impact.
              </p>
            </div>

            <Link
              href="/contact"
              className="group inline-flex min-h-10 w-fit shrink-0 items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold transition hover:border-blue-300 hover:text-blue-800"
            >
              Discuss Your Requirements
              <ArrowRight
                size={14}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </Reveal>

          <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
            {services.map((service, index) => (
              <ServiceCard
                key={service.title}
                service={service}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
{/* ENGINEERING PROCESS */}
<section className="relative isolate overflow-hidden bg-[#05060c] py-14 text-white sm:py-18 lg:py-22">

  {/* Background Glow */}
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(37,99,235,0.10),transparent_60%)]"
  />

  {/* Subtle Grid Background */}
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-size-[64px_64px] mask-[radial-gradient(ellipse_at_center,black,transparent_80%)]"
  />

  <div className="relative mx-auto w-full max-w-360 px-5 sm:px-8 lg:px-12">

    {/* Section Header */}
    <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">

      <div className="max-w-3xl">

        <SectionLabel dark>
          Our engineering process
        </SectionLabel>

        <h2 className="mt-5 text-3xl font-semibold leading-[1.12] tracking-[-0.055em] sm:text-4xl lg:text-5xl">
          A Clear and Collaborative
          <br className="hidden sm:block" />

          <span className="bg-linear-to-r from-blue-800 via-blue-500 to-blue-300 bg-clip-text text-transparent">
            Way of Working
          </span>
        </h2>

        <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
          We follow a structured yet flexible process to ensure
          transparency, quality and fast delivery.
        </p>

      </div>

      {/* CTA */}
      <Link
        href="/contact"
        className="group inline-flex min-h-11 w-fit shrink-0 items-center gap-3 rounded-lg border border-white/15 bg-white/[0.03] px-5 py-3 text-xs font-semibold text-white transition-all duration-300 hover:border-blue-500/50 hover:bg-blue-500/10 sm:text-sm"
      >
        Let's Discuss a Project

        <ArrowRight
          size={16}
          strokeWidth={1.7}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      </Link>

    </Reveal>

    {/* Engineering Process */}
    <div className="relative mt-10 sm:mt-12 lg:mt-16">

      {/* Desktop Connecting Line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[10%] right-[10%] top-10 hidden h-px bg-linear-to-r from-blue-900 via-blue-500/60 to-blue-900 lg:block"
      />

      <div className="relative grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-5 lg:grid-cols-5 lg:gap-5">

        {process.map((step, index) => {
          const Icon = step.icon;

          return (
            <motion.article
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: index * 0.09,
              }}
              className="group relative flex flex-col"
            >

              {/* Step Icon */}
              <div className="relative z-10 flex items-center gap-4 lg:justify-center">

                <div className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-blue-500/20 bg-[#0b1020] shadow-[0_0_25px_rgba(37,99,235,0.08)] transition-all duration-500 group-hover:-translate-y-1 group-hover:border-blue-400/50 group-hover:shadow-[0_0_35px_rgba(37,99,235,0.20)]">

                  {/* Icon Glow */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-2 rounded-xl bg-blue-500/10 opacity-60 blur-xl transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <Icon
                    size={32}
                    strokeWidth={1.5}
                    className="relative text-blue-400 transition-colors duration-300 group-hover:text-blue-300"
                  />

                  {/* Step Number */}
                  <span className="absolute -right-2 -top-2 flex h-7 min-w-7 items-center justify-center rounded-full border border-blue-500/30 bg-[#101a32] px-1.5 text-[10px] font-semibold tracking-wider text-blue-300">
                    {step.number}
                  </span>

                </div>

                {/* Mobile Connecting Line */}
                <div
                  aria-hidden="true"
                  className="h-px flex-1 bg-linear-to-r from-blue-500/30 to-transparent lg:hidden"
                />

              </div>

              {/* Step Content */}
              <div className="relative mt-5 flex flex-1 flex-col rounded-xl border border-white/[0.07] bg-white/[0.025] p-5 transition-all duration-300 group-hover:border-blue-500/25 group-hover:bg-blue-500/[0.04] lg:mt-7 lg:p-5">

                {/* Top Accent */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-5 top-0 h-px bg-linear-to-r from-transparent via-blue-500/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-blue-400/80">
                  Step {String(index + 1).padStart(2, "0")}
                </p>

                <h3 className="mt-3 text-base font-semibold tracking-[-0.025em] text-white transition-colors duration-300 group-hover:text-blue-300">
                  {step.title}
                </h3>

                <p className="mt-2.5 text-xs leading-6 text-slate-400 sm:text-sm">
                  {step.description}
                </p>

              </div>

              {/* Desktop Direction Arrow */}
              {index < process.length - 1 && (
                <div className="absolute -right-5 top-7 z-20 hidden h-6 w-6 items-center justify-center rounded-full border border-blue-500/20 bg-[#080d18] lg:flex">

                  <ArrowRight
                    size={12}
                    strokeWidth={1.8}
                    className="text-blue-400"
                  />

                </div>
              )}

            </motion.article>
          );
        })}

      </div>
    </div>

  </div>
</section>

      {/* TECHNOLOGY STACK */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto w-full max-w-360 px-5 sm:px-8 lg:px-12">
          <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <SectionLabel>Technology stack</SectionLabel>

              <h2 className="mt-4 text-3xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-4xl">
                Modern Tools
                <br />
                for Modern Systems
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600 sm:text-base">
                We select technologies based on project requirements,
                maintainability, scalability, and long-term operational needs.
              </p>
            </div>

            <span className="inline-flex items-center gap-2 text-xs font-medium text-slate-600">
              Selected technologies
              <ArrowUpRight size={14} />
            </span>
          </Reveal>

          <div className="mt-7 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {technologyGroups.map((group) => (
              <TechnologyCard key={group.title} group={group} />
            ))}
          </div>
        </div>
      </section>

      {/* WHY AXEIRO */}
      <section className="border-t border-slate-200/60 py-12 sm:py-16 lg:py-20">
        <div className="mx-auto grid w-full max-w-360 gap-8 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-12 lg:px-12">
          <Reveal className="max-w-xl">
            <SectionLabel>Why work with Axeiro</SectionLabel>

            <h2 className="mt-4 text-3xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-4xl">
              A Partner for
              <br />
              Your Long-<span className="bg-linear-to-r from-blue-800 to-blue-600 bg-clip-text text-transparent">Term Vision.</span>
            </h2>

            <p className="mt-4 text-sm leading-6 text-slate-600 sm:text-base">
              We combine a product mindset, technical depth, and a commitment
              to building technology that creates real value for users and
              businesses.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {principles.map(({ icon: Icon, title, description }, index) => (
              <motion.article
                key={title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="flex gap-3 rounded-xl border border-slate-200/80 bg-white p-4 sm:p-5"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-800">
                  <Icon size={21} strokeWidth={1.7} />
                </span>

                <div>
                  <h3 className="text-xs font-semibold sm:text-sm">
                    {title}
                  </h3>

                  <p className="mt-1.5 text-xs leading-5 text-slate-600">
                    {description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

{/* CTA */}
<section className="relative isolate overflow-hidden bg-[#05060c] text-white">

  {/* Background Image */}
  <div className="absolute inset-0 overflow-hidden">

    <div className="absolute inset-y-0 right-0 w-full md:w-[65%]">
      <Image
        src="/images/engineering/work-with-us-bg.png"
        alt="Mountain landscape representing the journey from ideas to real-world impact"
        fill
        sizes="(max-width: 767px) 100vw, 65vw"
        className="object-cover object-center opacity-90"
      />
    </div>

    {/* Horizontal Fade */}
    <div
      aria-hidden="true"
      className="absolute inset-0 bg-linear-to-r from-[#05060c] via-[#05060c]/90 to-transparent md:via-[#05060c]/45"
    />

    {/* Bottom Fade */}
    <div
      aria-hidden="true"
      className="absolute inset-0 bg-linear-to-t from-[#05060c] via-transparent to-[#05060c]/20"
    />

    {/* Subtle Blue Glow */}
    <div
      aria-hidden="true"
      className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_70%,rgba(37,99,235,0.12),transparent_45%)]"
    />

    {/* Mobile Overlay */}
    <div
      aria-hidden="true"
      className="absolute inset-0 bg-[#05060c]/65 md:hidden"
    />

  </div>

  {/* Section Content */}
  <div className="relative mx-auto grid w-full max-w-360 gap-10 px-5 py-14 sm:px-8 sm:py-20 md:min-h-100 md:grid-cols-[1fr_0.8fr] md:items-center lg:min-h-115 lg:px-12 lg:py-24">

    {/* Left Content */}
    <Reveal className="relative z-20 max-w-2xl">

      <SectionLabel dark>
        Let's build together
      </SectionLabel>

      <h2 className="mt-5 text-[clamp(2rem,4vw,3.8rem)] font-semibold leading-[1.12] tracking-[-0.055em] text-white">
        Have a product idea or
        <br className="hidden lg:block" />
        a{" "}
        <span className="bg-linear-to-r from-blue-600 via-blue-500 to-blue-300 bg-clip-text text-transparent">
          technical challenge?
        </span>
      </h2>

      <p className="mt-5 max-w-md text-sm leading-7 text-slate-400 sm:text-base sm:leading-8">
        We'd love to hear about it. Let's explore how we can work
        together.
      </p>

      {/* CTA Buttons */}
      <div className="mt-8 flex flex-wrap items-center gap-3">

        <Link
          href="/contact"
          className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-lg border border-blue-500/30 bg-blue-700 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-600 hover:shadow-[0_0_30px_rgba(37,99,235,0.25)]"
        >
          Start a Project

          <ArrowRight
            size={16}
            strokeWidth={1.8}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>

        <Link
          href="/about"
          className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-lg border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-400/50 hover:bg-white/10"
        >
          About Axeiro

          <ArrowUpRight
            size={16}
            strokeWidth={1.7}
            className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </Link>

      </div>
    </Reveal>

    {/* Right Content */}
    <Reveal className="relative z-10 flex h-full min-h-35 flex-col justify-end md:items-end md:justify-end">

      <div className="w-fit md:mb-1 md:text-right">

        {/* Engineering Label */}
        <div className="flex items-center gap-3 md:justify-end">

          <span className="h-px w-8 bg-blue-400/70" />

          <p className="text-[10px] font-medium tracking-[0.22em] text-blue-300">
            AXEIRO ENGINEERING
          </p>

        </div>

        {/* Visual Heading */}
        <p className="mt-4 text-2xl font-semibold leading-[1.15] tracking-[-0.045em] text-white sm:text-3xl lg:text-4xl">
          From Ideas
          <br />
          to Real-World
          <br />
          <span className="bg-linear-to-r from-blue-800 to-blue-300 bg-clip-text text-transparent">
            Impact.
          </span>
        </p>

      </div>

    </Reveal>

  </div>

  {/* Subtle Bottom Border */}
  <div
    aria-hidden="true"
    className="absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-blue-500/30 to-transparent"
  />

</section>
    </main>
  );
}
