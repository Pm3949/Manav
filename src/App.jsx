import React, { useState, useEffect, useMemo } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import {
  ArrowUpRight, Check, Copy, Download, Github, Linkedin, Mail, MapPin, Calendar
} from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectCard from './components/ProjectCard';
import RepoDirectory from './components/RepoDirectory';
import {
  profile,
  experience,
  projects,
  projectFilters,
  achievements,
  coursework,
  technicalSkills,
} from './data/portfolio';

const SectionHeader = ({ index, label, title, description }) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.05 }}
    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
    className="mb-12 max-w-2xl"
  >
    <p className="font-mono-label text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#4e5b73] mb-3 flex items-center gap-2.5">
      <span className="text-[#8a93a3] tabular-nums">{index}</span>
      <span className="w-5 h-px bg-[#cfccc2]" aria-hidden="true" />
      <span>{label}</span>
    </p>
    <h2 className="font-display text-3xl sm:text-[2.15rem] font-bold tracking-[-0.03em] text-[#14171f] leading-[1.15]">
      {title}
    </h2>
    {description && (
      <p className="mt-3 text-[15px] text-[#555e70] leading-relaxed">
        {description}
      </p>
    )}
  </motion.div>
);

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Track visible section for header underline
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('section[id]'));
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-32% 0px -55% 0px' }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedFilter === 'all') return projects;
    if (selectedFilter === 'flagship') return projects.filter((p) => p.featured);
    return projects.filter((p) => p.category === selectedFilter);
  }, [selectedFilter]);

  const flagshipProjects = useMemo(
    () => projects.filter((p) => p.featured),
    []
  );

  const coreBuilds = useMemo(
    () => projects.filter((p) => !p.featured && (p.category === 'fullstack' || p.category === 'systems')),
    []
  );

  const utilityProjects = useMemo(
    () => projects.filter((p) => p.category === 'other'),
    []
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#fafaf8] text-[#14171f]">
        <Navbar activeSection={activeSection} />

        <main className="max-w-6xl mx-auto px-5 sm:px-8">
          {/* ── HERO ── */}
          <Hero />

          {/* ── EXPERIENCE ── */}
          <section id="experience" className="section-rule py-20 sm:py-24">
            <SectionHeader
              index="01"
              label="Experience"
              title="Where I’ve Engineered"
              description="Production AI infrastructure and localized LLM serving systems."
            />

            <div className="space-y-8">
              {experience.map((job) => (
                <motion.article
                  key={`${job.company}-${job.role}`}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="surface-card rounded-xl p-6 sm:p-8 lg:p-10"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
                    {/* Left Meta Column */}
                    <div className="lg:col-span-4 space-y-3">
                      <div className="inline-flex items-center gap-1.5 font-mono-label text-[11px] font-medium uppercase tracking-[0.06em] px-2.5 py-1 rounded bg-[#eef2f7] text-[#1b2a4a] border border-[#cfd8e6]">
                        {job.project}
                      </div>
                      <div>
                        <h3 className="font-display text-xl font-bold text-[#14171f] leading-snug">
                          {job.company}
                        </h3>
                        <p className="text-[14.5px] font-medium text-[#3d4554] mt-0.5">
                          {job.role}
                        </p>
                      </div>
                      <div className="space-y-1.5 pt-1 text-[13px] text-[#666e7e]">
                        <p className="flex items-center gap-2">
                          <Calendar size={13.5} className="text-[#8a93a3]" />
                          <span className="tabular-nums">{job.duration}</span>
                        </p>
                        <p className="flex items-center gap-2">
                          <MapPin size={13.5} className="text-[#8a93a3]" />
                          <span>{job.location}</span>
                        </p>
                      </div>
                    </div>

                    {/* Right Content Column */}
                    <div className="lg:col-span-8 lg:border-l lg:border-[#eceae3] lg:pl-10">
                      <p className="text-[15px] text-[#2f3644] leading-relaxed mb-5 font-medium">
                        {job.summary}
                      </p>

                      <ul className="space-y-3 mb-6">
                        {job.points.map((point, i) => (
                          <li
                            key={i}
                            className="flex gap-3 text-[14.5px] leading-[1.65] text-[#4a5262]"
                          >
                            <span
                              className="w-1.5 h-1.5 rounded-full bg-[#1b2a4a] shrink-0 mt-[10px]"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[#f0eee8]">
                        {job.tags.map((tag) => (
                          <span key={tag} className="tag-chip px-2.5 py-1.5 rounded">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </section>

          {/* ── SELECTED WORKS ── */}
          <section id="projects" className="section-rule py-20 sm:py-24">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div className="max-w-xl">
                <p className="font-mono-label text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#4e5b73] mb-3 flex items-center gap-2.5">
                  <span className="text-[#8a93a3] tabular-nums">02</span>
                  <span className="w-5 h-px bg-[#cfccc2]" aria-hidden="true" />
                  <span>Selected Work</span>
                </p>
                <h2 className="font-display text-3xl sm:text-[2.15rem] font-bold tracking-[-0.03em] text-[#14171f] leading-[1.15]">
                  Featured Projects
                </h2>
                <p className="mt-3 text-[15px] text-[#555e70] leading-relaxed">
                  Multi-agent AI platforms, real-time web applications, and operating system internals.
                </p>
              </div>

              {/* Filter Tabs — single row on desktop */}
              <div
                role="tablist"
                aria-label="Filter projects by category"
                className="flex flex-wrap sm:flex-nowrap items-center gap-1 p-1 rounded-lg bg-[#f3f2ed] border border-[#e4e2da] self-start lg:self-auto shrink-0"
              >
                {projectFilters.map((tab) => {
                  const active = selectedFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      id={`project-filter-${tab.id}`}
                      aria-selected={active}
                      onClick={() => setSelectedFilter(tab.id)}
                      className={`relative px-3 py-1.5 rounded-md text-[12.5px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                        active ? 'text-[#14171f]' : 'text-[#5b6373] hover:text-[#14171f]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="activeProjectFilter"
                          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                          className="absolute inset-0 bg-white rounded-md border border-[#e4e2da] shadow-[0_1px_2px_rgba(20,23,31,0.05)]"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {selectedFilter === 'all' ? (
              <>
                {/* Flagship 2-column grid (items-start prevents accordion sibling stretch) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                  {flagshipProjects.map((project, index) => (
                    <ProjectCard key={project.id} project={project} index={index} />
                  ))}
                </div>

                {/* Secondary Full-Stack & AI Systems — balanced 3-column row */}
                <div className="flex items-center gap-3 mb-5 mt-12">
                  <h3 className="font-mono-label text-[11.5px] font-medium uppercase tracking-[0.12em] text-[#5b6373]">
                    Additional Engineering Builds
                  </h3>
                  <span className="h-px flex-1 bg-[#e4e2da]" aria-hidden="true" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {coreBuilds.map((project, index) => (
                    <ProjectCard key={project.id} project={project} index={index} compact />
                  ))}
                </div>

                {/* Lightweight Web Apps & Utilities — balanced 4-column row */}
                <div className="flex items-center gap-3 mb-5 mt-10">
                  <h3 className="font-mono-label text-[11.5px] font-medium uppercase tracking-[0.12em] text-[#5b6373]">
                    Web Apps &amp; Utilities
                  </h3>
                  <span className="h-px flex-1 bg-[#e4e2da]" aria-hidden="true" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {utilityProjects.map((project, index) => (
                    <ProjectCard key={project.id} project={project} index={index} compact />
                  ))}
                </div>
              </>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                {filteredProjects.map((project, index) => (
                  <ProjectCard key={project.id} project={project} index={index} />
                ))}
              </div>
            )}
          </section>

          {/* ── ACHIEVEMENTS & EDUCATION ── */}
          <section id="achievements" className="section-rule py-20 sm:py-24">
            <SectionHeader
              index="03"
              label="Background"
              title="Achievements & Education"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
              {/* Achievements Ledger */}
              <div className="lg:col-span-7">
                <h3 className="font-mono-label text-[11.5px] font-medium uppercase tracking-[0.12em] text-[#5b6373] mb-4">
                  Honors &amp; Competitive Programming
                </h3>
                <div className="border-t border-[#e4e2da] divide-y divide-[#e4e2da]">
                  {achievements.map((item, idx) => (
                    <motion.div
                      key={item.context}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.05 }}
                      transition={{ duration: 0.3, delay: idx * 0.04 }}
                      className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
                    >
                      <div className="sm:col-span-4">
                        <p className="font-display text-lg font-bold text-[#14171f] tracking-tight tabular-nums">
                          {item.metric}
                        </p>
                        <p className="font-mono-label text-[11px] text-[#666e7e] mt-0.5">
                          {item.context}
                        </p>
                      </div>
                      <p className="sm:col-span-8 text-[14.5px] text-[#4a5262] leading-relaxed">
                        {item.description}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Education Card */}
              <div className="lg:col-span-5">
                <h3 className="font-mono-label text-[11.5px] font-medium uppercase tracking-[0.12em] text-[#5b6373] mb-4">
                  Academic Foundation
                </h3>
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.35 }}
                  className="surface-card rounded-xl p-6 sm:p-7"
                >
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <span className="font-mono-label text-[11px] font-medium px-2.5 py-1 rounded bg-[#eef2f7] text-[#1b2a4a] border border-[#cfd8e6]">
                      {profile.duration}
                    </span>
                    <span className="font-mono-label text-[12px] font-semibold text-[#14171f] tabular-nums">
                      CGPA {profile.cgpa}
                    </span>
                  </div>

                  <h4 className="font-display text-[1.15rem] font-bold text-[#14171f] leading-snug mb-2">
                    Indian Institute of Technology (Indian School of Mines), Dhanbad
                  </h4>
                  <p className="text-[14px] text-[#4a5262] leading-relaxed mb-5">
                    {profile.degree}
                  </p>

                  <div className="pt-4 border-t border-[#eceae3]">
                    <p className="font-mono-label text-[11px] uppercase tracking-[0.08em] text-[#666e7e] mb-2.5">
                      Relevant Coursework
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {coursework.map((course) => (
                        <span key={course} className="tag-chip px-2.5 py-1.5 rounded">
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* ── TECHNICAL SKILLS MATRIX ── */}
          <section id="skills" className="section-rule py-20 sm:py-24">
            <SectionHeader
              index="04"
              label="Capabilities"
              title="Technical Stack"
              description="Languages, frameworks, AI retrieval architectures, and systems tooling used in production and research."
            />

            <div className="border-t border-[#e4e2da] divide-y divide-[#e4e2da]">
              {technicalSkills.map((group, idx) => (
                <motion.div
                  key={group.category}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.28, delay: Math.min(idx * 0.02, 0.14) }}
                  className="py-4 sm:py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline"
                >
                  <h3 className="md:col-span-3 font-mono-label text-[12px] font-medium uppercase tracking-[0.08em] text-[#4e5b73]">
                    {group.category}
                  </h3>
                  <div className="md:col-span-9 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 rounded-md text-[13px] font-medium text-[#2f3644] bg-white border border-[#e4e2da] hover:border-[#b9b6ab] transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* ── GITHUB REPOSITORY DIRECTORY ── */}
          <section id="repositories" className="section-rule py-20 sm:py-24">
            <SectionHeader
              index="05"
              label="Open Source"
              title="Repository Directory"
              description="Searchable index of public repositories across AI engineering, full-stack web apps, and systems coursework."
            />
            <RepoDirectory />
          </section>
        </main>

        {/* ── CONTACT & DARK EDITORIAL FOOTER ── */}
        <section id="contact" className="mt-8 bg-[#121824] text-[#f5f6f8]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
              <div className="lg:col-span-7">
                <p className="font-mono-label text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#9aa3b2] mb-4 flex items-center gap-2.5">
                  <span className="tabular-nums">06</span>
                  <span className="w-5 h-px bg-white/25" aria-hidden="true" />
                  <span>Contact</span>
                </p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.03em] leading-[1.12] text-white mb-5">
                  Let’s build something reliable.
                </h2>
                <p className="text-[15.5px] sm:text-base text-[#b5becc] max-w-xl leading-relaxed">
                  Currently open to full-time Software Engineering, AI Engineering, and selective
                  freelance collaborations. Feel free to reach out directly via email or LinkedIn.
                </p>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-3">
                <div className="flex items-stretch gap-2.5">
                  <a
                    href={`mailto:${profile.email}`}
                    id="contact-email-btn"
                    className="flex-1 min-w-0 inline-flex items-center justify-center gap-2 px-3.5 sm:px-5 py-3.5 rounded-lg btn-on-dark-primary text-[13px] sm:text-sm font-semibold"
                  >
                    <Mail size={15} strokeWidth={2} className="shrink-0" />
                    <span className="truncate">{profile.email}</span>
                  </a>
                  <button
                    type="button"
                    id="contact-copy-email"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 sm:px-4 py-3.5 rounded-lg btn-on-dark-secondary text-[13px] sm:text-sm font-medium cursor-pointer shrink-0"
                  >
                    {copiedEmail ? (
                      <>
                        <Check size={14} className="text-emerald-300" />
                        <span className="text-emerald-200">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={14} />
                        <span className="hidden sm:inline">Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-2.5">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    id="contact-github-btn"
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg btn-on-dark-secondary text-[13px] font-medium"
                  >
                    <Github size={14} />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    id="contact-linkedin-btn"
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg btn-on-dark-secondary text-[13px] font-medium"
                  >
                    <Linkedin size={14} />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={profile.resumeUrl}
                    download="Manav_Patel_Resume.pdf"
                    id="contact-resume-btn"
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg btn-on-dark-secondary text-[13px] font-medium"
                  >
                    <Download size={14} />
                    <span>Resume</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Bar */}
          <footer className="border-t border-white/10">
            <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-6 pb-24 sm:pb-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12.5px] text-[#8d97a8] text-center sm:text-left">
              <p>© {new Date().getFullYear()} {profile.name} · IIT (ISM) Dhanbad</p>
              <a
                href="#home"
                className="inline-flex items-center gap-1 hover:text-white transition-colors"
              >
                Back to top
                <ArrowUpRight size={13} className="-rotate-45" />
              </a>
            </div>
          </footer>
        </section>
      </div>
    </MotionConfig>
  );
}
