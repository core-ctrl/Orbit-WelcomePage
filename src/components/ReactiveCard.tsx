"use client";

import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { MouseEvent } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface ReactiveCardProps {
  title: string;
  badgeText: string;
  badgeColorClass: string;
  description: string;
  linkText: string;
  href: string;
  glowColor: string;
}

export default function ReactiveCard({
  title,
  badgeText,
  badgeColorClass,
  description,
  linkText,
  href,
  glowColor,
}: ReactiveCardProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 30 }}
      className="group relative flex flex-col w-full h-full cursor-none"
      onMouseMove={handleMouseMove}
    >
      <Link href={href} target="_blank" className="flex-1 flex flex-col bg-[#0A0A0A] border border-white/10 rounded-3xl p-10 sm:p-12 relative overflow-hidden transition-colors duration-500 hover:bg-[#0f0f0f] hover:border-white/30 z-10 cursor-none">
        
        {/* Dynamic Framer Motion Spotlight */}
        <motion.div
          className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-300 group-hover:opacity-100"
          style={{
            background: useMotionTemplate`
              radial-gradient(
                450px circle at ${mouseX}px ${mouseY}px,
                ${glowColor},
                transparent 80%
              )
            `,
          }}
        />

        {/* Content */}
        <div className="flex justify-between items-center mb-8 relative z-20">
          <h3 className="text-2xl font-serif-headline text-white tracking-tight">{title}</h3>
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-mono tracking-widest ${badgeColorClass}`}>
            {badgeText}
          </span>
        </div>
        
        <p className="text-sm text-neutral-400 leading-relaxed mb-12 relative z-20 group-hover:text-neutral-300 transition-colors duration-500">
          {description}
        </p>
        
        <div className="mt-auto relative z-20 flex items-center justify-between">
          <span className="inline-flex items-center text-sm font-bold text-white group-hover:text-white transition-colors duration-500 drop-shadow-md">
            {linkText}
          </span>
          <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:border-white group-hover:bg-white/10 transition-all duration-500 shadow-xl bg-[#0A0A0A]">
            <ArrowRight className="w-4 h-4 text-white group-hover:-rotate-45 transition-transform duration-500" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
