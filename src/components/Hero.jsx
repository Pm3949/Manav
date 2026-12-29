import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { profile, keyMetrics } from '../data/portfolio';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function Hero() {
  return (
    <section
      id="home"
      className="pt-24 pb-14 sm:pt-28 sm:pb-16 lg:pt-28 lg:pb-16"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Editorial Column */}
        <div className="lg:col-span-7 xl:col-span-8">
          <motion.p
            {...fadeUp(0)}
            className="font-mono-label text-[11px] sm:text-xs font-medium uppercase tracking-[0.13em] text-[#4e5b73] mb-4"
          >
            {profile.role} ·{' '}
            <span className="whitespace-nowrap">{profile.institution}</span>
          </motion.p>

          <motion.h1
            {...fadeUp(0.06)}
            className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-[4rem] font-extrabold text-[#14171f] leading-[1.06] tracking-[-0.035em] mb-5"
          >
            Manav Patel
          </motion.h1>

          <motion.p
            {...fadeUp(0.12)}
            className="text-base sm:text-[1.15rem] text-[#3d4554] leading-[1.6] max-w-[38rem] mb-3.5 font-normal"
          >
            I design and ship production AI inference pipelines, multi-agent platforms,
            real-time full-stack web systems, and low-level operating system extensions.
          </motion.p>

          <motion.p
            {...fadeUp(0.16)}
            className="text-sm sm:text-[14.5px] text-[#666e7e] leading-relaxed max-w-[36rem] mb-7"
          >
            Dual B.Tech student in Electronics &amp; Communication and Computer Science at{' '}
            <span className="text-[#14171f] font-medium">Indian Institute of Technology (ISM), Dhanbad</span>.
            Incoming TechnoRise AI Engineer Intern at <span className="text-[#14171f] font-medium">Tech Mahindra</span>.
          </motion.p>

          {/* Primary Actions */}
          <motion.div
            {...fadeUp(0.22)}
            className="flex flex-wrap items-center gap-3 mb-7"
          >
            <a
              href="#projects"
              id="hero-view-work"
              className="inline-flex items-center gap-2 px-5 py-2.5 sm:py-3 rounded-lg btn-primary text-sm font-medium"
            >
              View Selected Work
              <ArrowDownRight size={16} strokeWidth={2} />
            </a>
            <a
              href={profile.resumeUrl}
              download="Manav_Patel_Resume.pdf"
              id="hero-download-resume"
              className="inline-flex items-center gap-2 px-5 py-2.5 sm:py-3 rounded-lg btn-secondary text-sm font-medium"
            >
              <Download size={15} strokeWidth={2} />
              Download Resume
            </a>
          </motion.div>

          {/* Subtle Social / Contact Row */}
          <motion.div
            {...fadeUp(0.28)}
            className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13.5px] text-[#555e70]"
          >
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              id="hero-github-link"
              className="inline-flex items-center gap-1.5 hover:text-[#14171f] transition-colors"
            >
              <Github size={15} strokeWidth={1.9} />
              <span>GitHub</span>
            </a>
            <span className="hidden sm:inline text-[#d4d1c7] select-none" aria-hidden="true">/</span>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              id="hero-linkedin-link"
              className="inline-flex items-center gap-1.5 hover:text-[#14171f] transition-colors"
            >
              <Linkedin size={15} strokeWidth={1.9} />
              <span>LinkedIn</span>
            </a>
            <span className="hidden sm:inline text-[#d4d1c7] select-none" aria-hidden="true">/</span>
            <a
              href={`mailto:${profile.email}`}
              id="hero-email-link"
              className="inline-flex items-center gap-1.5 hover:text-[#14171f] transition-colors"
            >
              <Mail size={15} strokeWidth={1.9} />
              <span>{profile.email}</span>
            </a>
          </motion.div>
        </div>

        {/* Right Portrait Frame */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 xl:col-span-4 max-w-[300px] sm:max-w-[320px] w-full mx-auto lg:mx-0 lg:ml-auto"
        >
          <figure className="portrait-frame rounded-2xl overflow-hidden">
            <div className="bg-white aspect-[4/4.05] w-full overflow-hidden">
              <img
                src={profile.portraitUrl}
                alt="Portrait of Manav Patel, Software and AI Systems Engineer"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <figcaption className="border-t border-[#e4e2da] bg-[#fafaf8] px-4 py-3 flex items-center justify-between gap-3">
              <div>
                <p className="text-[12px] font-semibold text-[#14171f] leading-tight">
                  {profile.availability}
                </p>
                <p className="text-[11px] text-[#666e7e] mt-1">
                  Dual B.Tech · ECE &amp; CSE
                </p>
              </div>
              <span className="font-mono-label text-[10.5px] font-medium px-2 py-1 rounded bg-[#f0fdf4] text-[#166534] border border-[#bbf7d0] shrink-0">
                2027
              </span>
            </figcaption>
          </figure>
        </motion.div>
      </div>

      {/* Academic Standing Strip */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="mt-10 lg:mt-12 pt-7 border-t border-[#e4e2da] flex flex-wrap items-center gap-x-8 gap-y-4"
      >
        {keyMetrics.map((metric) => (
          <div key={metric.label} className="flex flex-wrap items-baseline gap-x-3.5 gap-y-1">
            <p className="font-display text-2xl sm:text-[1.7rem] font-bold tracking-tight text-[#14171f] tabular-nums">
              {metric.value}
            </p>
            <p className="text-[13.5px] font-medium text-[#3d4554]">
              {metric.label}
            </p>
            <span className="hidden sm:inline text-[#d4d1c7] select-none" aria-hidden="true">·</span>
            <p className="font-mono-label text-[11.5px] text-[#6d7585]">
              {metric.detail}
            </p>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
