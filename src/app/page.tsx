"use client";

import { ArrowDown } from "lucide-react";
import Link from "next/link";
import ReactiveCard from "@/components/ReactiveCard";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="flex-1 flex flex-col bg-[#020202] min-h-screen text-[#e5e5e5] font-sans selection:bg-[var(--color-electric-blue)] selection:text-white overflow-x-hidden relative">


      {/* Dynamic Revolving Starfield & Cinematic Nebula */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-[#020202]">
        <div className="absolute inset-0 bg-grid-pattern opacity-40 mix-blend-overlay"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150vw] h-[150vh] bg-nebula opacity-100 mix-blend-screen"></div>
        <div className="absolute top-1/2 left-1/2 w-[300vw] h-[300vh] bg-stars animate-revolve-slow opacity-60"></div>
        <div className="absolute top-1/2 left-1/2 w-[250vw] h-[250vh] bg-stars-2 animate-revolve-fast opacity-80"></div>
      </div>

      {/* Outer framing container */}
      <div className="relative w-full mx-auto min-h-screen flex flex-col p-6 sm:p-8 md:p-12 overflow-hidden z-10">

        {/* Simplified Header */}
        <header className="w-full max-w-[1600px] mx-auto flex items-center justify-between z-50 relative">
          <div className="flex-1"></div>

          <div className="flex-1 flex justify-center">
            <Link href="/" className="flex items-center gap-2 font-bold tracking-widest uppercase text-white text-xl hover:text-[var(--color-electric-blue)] transition-colors">
              <span className="w-4 h-4 bg-[var(--color-electric-blue)] clip-polygon-[50%_0%,_100%_50%,_50%_100%,_0%_50%] rounded-sm"></span>
              THE ORBIT
            </Link>
          </div>

          <div className="flex-1 flex justify-end gap-6 font-mono text-[11px] uppercase tracking-widest text-white/60">
            <Link href="https://github.com/core-ctrl/Orbit" target="_blank" className="hover:text-white transition-colors cursor-none">Github</Link>
            <Link href="#products" className="hover:text-white transition-colors cursor-none">Platform</Link>
          </div>
        </header>

        {/* Cinematic Hero Section */}
        <section className="flex-1 relative flex flex-col items-center justify-center w-full mt-10 mb-20 z-20">

          {/* Typography */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative z-30 text-center pointer-events-none mt-[-10vh]"
          >
            <h1 className="font-sans text-[13vw] sm:text-[10vw] leading-[0.9] font-bold text-white tracking-tighter drop-shadow-[0_0_80px_rgba(26,75,255,0.2)]">
              we are <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-[var(--color-electric-blue)]">THE ORBIT.</span>
            </h1>

            <p className="mt-8 sm:mt-10 max-w-2xl mx-auto text-base sm:text-lg text-neutral-400 font-light leading-relaxed drop-shadow-md px-4 pointer-events-auto">
              A dynamic digital ecosystem building <span className="text-white font-medium">innovative products</span> and providing <span className="text-white font-medium">premium technical services</span>. We engineer mission-critical solutions designed to scale your business into the future.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
            className="mt-12 z-30 relative animate-bounce pointer-events-auto"
            style={{ animationDuration: '3s' }}
          >
            <a href="#products" className="group inline-flex items-center justify-center px-10 py-4 rounded-full bg-white text-black font-bold text-sm hover:bg-[var(--color-electric-blue)] hover:text-white transition-all shadow-[0_0_40px_rgba(255,255,255,0.2)] hover:shadow-[0_0_60px_rgba(26,75,255,0.6)]">
              Explore Ecosystem
              <ArrowDown className="ml-3 w-4 h-4 group-hover:translate-y-1 transition-transform" />
            </a>
          </motion.div>

        </section>

        {/* 2D Top-Down Orbital Animation */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200vw] h-[200vw] sm:w-[150vw] sm:h-[150vw] md:w-[120vw] md:h-[120vw] lg:w-[100vw] lg:h-[100vw] z-0 pointer-events-none flex items-center justify-center mix-blend-screen opacity-80">
          <div className="relative w-full h-full">

            {/* Outer Ring */}
            <div className="absolute inset-[10%] border-[1px] border-white/10 rounded-full animate-orbit-1"></div>

            {/* Middle Ring */}
            <div className="absolute inset-[25%] border-[1px] border-white/15 rounded-full animate-orbit-2"></div>

            {/* Inner Ring */}
            <div className="absolute inset-[40%] border-[1px] border-white/20 rounded-full animate-orbit-3"></div>

            {/* Glowing Core */}
            <div className="absolute inset-[48%] rounded-full bg-white opacity-5 shadow-[0_0_60px_rgba(255,255,255,0.2)] animate-pulse"></div>
          </div>
        </div>

      </div>

      {/* Products Section */}
      <section id="products" className="relative z-40 w-full max-w-6xl mx-auto px-6 py-32 border-t border-white/5 bg-[#020202]">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <h2 className="font-serif-headline text-4xl sm:text-6xl font-medium tracking-tight text-white">
            Our Products.
          </h2>
          <p className="mt-4 text-[var(--color-electric-blue)] font-mono text-xs uppercase tracking-widest">
            Nodes in the ecosystem
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 cursor-none"
        >

          {/* Rushes Node */}
          <ReactiveCard
            title="Rushes"
            badgeText="LIVE"
            badgeColorClass="bg-green-500/10 text-green-500 border border-green-500/20"
            description="Premium cinematic discovery. Explore trending movies and series, watch high-quality trailers, and build personalized watchlists with a stunning Netflix-style interface."
            linkText="Launch Platform"
            href="https://rushes.theorbit.in/"
            glowColor="rgba(167, 243, 208, 0.15)"
          />

          {/* Orbit Observability Node */}
          <ReactiveCard
            title="Observability"
            badgeText="PENDING"
            badgeColorClass="bg-white/5 text-white/40 border border-white/10"
            description="Enterprise-grade telemetry. Next-generation, self-hosted observability and incident management platform offering real-time incident tracking and bidirectional SDK control."
            linkText="View Source"
            href="https://github.com/core-ctrl/Orbit"
            glowColor="rgba(26, 75, 255, 0.15)"
          />

        </motion.div>
      </section>
      <Link href="#contact" className="hover:text-white transition-colors cursor-none">
        Contact
      </Link>
      {/* Contact Section */}
      <section
        id="contact"
        className="relative z-40 w-full border-t border-white/5 bg-[#020202]"
      >
        <div className="max-w-6xl mx-auto px-6 py-24 text-center">
          <h2 className="text-4xl sm:text-5xl font-semibold text-white">
            Contact Us
          </h2>

          <p className="mt-6 max-w-2xl mx-auto text-neutral-400 leading-relaxed">
            For any enquiries, technical support, partnership opportunities,
            bug reports, or general questions, please contact us using our
            official email address.
          </p>

          <a
            href="mailto:admin@theorbit.in"
            className="mt-10 inline-flex items-center rounded-full border border-[var(--color-electric-blue)] px-8 py-4 text-lg font-medium text-white hover:bg-[var(--color-electric-blue)] transition-all shadow-[0_0_30px_rgba(26,75,255,0.25)]"
          >
            admin@theorbit.in
          </a>

          <p className="mt-6 text-sm text-neutral-500">
            This is the only official email address of <span className="text-white">The Orbit</span>.
            If you have any enquiries, encounter any issues, or require assistance,
            please email us here.
          </p>
        </div>
      </section>
    </main>
  );
}
