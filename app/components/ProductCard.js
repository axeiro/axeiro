"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function ProductCard({ product, index = 0 }) {
  const Icon = product.icon;

  return (
    <motion.article
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#252235] bg-[#08080c] transition-colors duration-300 hover:border-[#6336f5]/60"
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      whileHover={{ y: -4 }}
    >
      {/* Product visual */}
      <div className="relative aspect-[1.05/1] w-full shrink-0 overflow-hidden">

        {/* Background gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#1b1535_0%,#10101c_55%,#08080c_100%)]" />

        {/* Product icon */}
        {Icon && (
          <div className="absolute left-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/5 bg-[#211b35]/90 backdrop-blur-md">
            <Icon
              size={18}
              strokeWidth={1.8}
              className="text-[#a078ff]"
              aria-hidden="true"
            />
          </div>
        )}

        {/* Product image */}
        <Link
          href={product.href}
          aria-label={`Explore ${product.name}`}
          className="absolute inset-0 block"
        >
          <Image
            src={product.image}
            alt={`${product.name} visual`}
            fill
            sizes="(max-width: 639px) 90vw, (max-width: 1023px) 45vw, (max-width: 1279px) 30vw, 20vw"
            className="object-contain object-bottom transition-transform duration-700 ease-out group-hover:scale-[1.06]"
          />
        </Link>

        {/* Bottom image fade */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[28%] bg-linear-to-t from-[#08080c] via-[#08080c]/40 to-transparent" />
      </div>

      {/* Product content */}
      <div className="relative z-10 flex flex-1 flex-col px-5 pb-5">

        {/* Product name */}
        <Link
          href={product.href}
          className="w-fit"
        >
          <h3 className="text-[17px] font-semibold leading-[1.45] tracking-[-0.035em] text-white transition-colors duration-300 group-hover:text-[#c4adff]">
            {product.name}
          </h3>
        </Link>

        {/* Product subtitle */}
        {product.subtitle && (
          <p className="mt-0.5 text-[14px] font-medium leading-[1.5] tracking-[-0.025em] text-[#dedee5]">
            {product.subtitle}
          </p>
        )}

        {/* Product description */}
        <p className="mt-3 mb-5 text-[13px] leading-[1.7] text-[#a1a1aa]">
          {product.description}
        </p>

        {/* Card footer */}
        <div className="mt-auto flex items-center justify-between">

          {/* Explore button */}
          <Link
            href={product.href}
            aria-label={`View ${product.name}`}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#39334d] bg-[#14121f] text-white transition-all duration-300 hover:border-[#8b5cf6] hover:bg-[#6336f5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6336f5]"
          >
            <ArrowRight
              size={17}
              strokeWidth={1.8}
              className="transition-transform duration-300 group-hover:translate-x-0.5"
            />
          </Link>

        </div>
      </div>
    </motion.article>
  );
}