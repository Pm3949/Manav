import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Github } from 'lucide-react';

export default function ProjectCard({ project, index, compact = false }) {
  const [expanded, setExpanded] = useState(false);
  const hasHighlights = Array.isArray(project.highlights) && project.highlights.length > 0;
  const formattedIndex = String(index + 1).padStart(2, '0');

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.32, delay: Math.min(index * 0.04, 0.14), ease: [0.22, 1, 0.36, 1] }}
      className={`surface-card surface-card-interactive rounded-xl flex flex-col justify-between ${
        compact ? 'p-5 h-full' : 'p-6 sm:p-7'
      }`}
    >
      <div>
        {/* Meta & Action Links */}
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex items-center gap-2.5 min-w-0">
            {!compact && (
              <span className="font-mono-label text-[11.5px] font-medium text-[#7b8394] tabular-nums shrink-0">
                {formattedIndex}
              </span>
            )}
            <span className="font-mono-label text-[11px] font-medium uppercase tracking-[0.06em] text-[#4e5b73] truncate">
              {project.categoryLabel}
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open live demo for ${project.name}`}
                title="Live demo"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-[12px] font-medium text-[#1b2a4a] bg-[#eef2f7] hover:bg-[#e1e8f2] transition-colors"
              >
                <span>Live</span>
                <ArrowUpRight size={13} strokeWidth={2} />
              </a>
            )}
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              aria-label={`View source code for ${project.name} on GitHub`}
              title="GitHub repository"
              className="p-1.5 rounded-md text-[#5b6373] border border-transparent hover:border-[#e4e2da] hover:bg-[#f3f2ed] hover:text-[#14171f] transition-colors"
            >
              <Github size={15} strokeWidth={1.9} />
            </a>
          </div>
        </div>

        {/* Title & Summary */}
        <h3
          className={`font-display font-bold text-[#14171f] tracking-[-0.02em] leading-snug mb-2.5 ${
            compact ? 'text-[16.5px]' : 'text-xl sm:text-[1.3rem]'
          }`}
        >
          {project.name}
        </h3>

        <p
          className={`text-[#4a5262] leading-[1.6] ${
            compact ? 'text-[13.5px] mb-4' : 'text-[14.5px] mb-5'
          }`}
        >
          {project.summary}
        </p>

        {/* Expandable Architecture Notes */}
        {hasHighlights && !compact && (
          <div className="mb-5">
            <button
              type="button"
              id={`project-toggle-${project.id}`}
              aria-expanded={expanded}
              onClick={() => setExpanded((prev) => !prev)}
              className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#1b2a4a] hover:text-[#2f4980] transition-colors cursor-pointer"
            >
              <span>{expanded ? 'Hide architecture details' : 'Architecture & key highlights'}</span>
              <ChevronDown
                size={14}
                strokeWidth={2}
                className={`transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}
              />
            </button>

            <AnimatePresence initial={false}>
              {expanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <ul className="mt-3.5 pt-3.5 border-t border-[#eceae3] space-y-2.5">
                    {project.highlights.map((bullet, i) => (
                      <li
                        key={i}
                        className="flex gap-2.5 text-[13px] leading-[1.58] text-[#424957]"
                      >
                        <span
                          className="w-1 h-1 rounded-full bg-[#1b2a4a]/60 shrink-0 mt-[9px]"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Tech Stack Tags */}
      <div className="flex flex-wrap gap-1.5 pt-3.5 border-t border-[#f0eee8] mt-auto">
        {project.tags.map((tag) => (
          <span key={tag} className="tag-chip px-2 py-1.5 rounded">
            {tag}
          </span>
        ))}
      </div>
    </motion.article>
  );
}
