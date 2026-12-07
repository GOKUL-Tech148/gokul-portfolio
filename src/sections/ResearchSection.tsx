import { BookOpen, ExternalLink, FileText } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { profile } from '../data/profile';

export function ResearchSection() {
  return (
    <section id="research" className="border-b border-[#334155] bg-[#0B1120]/60 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Research"
            title="Academic &amp; Technical Publication"
            description="Research exploring continual learning, graph neural networks, and deep reinforcement learning."
          />
        </Reveal>

        <div className="space-y-6">
          {profile.research.map((paper, index) => (
            <Reveal key={paper.title} delayMs={index * 80}>
              <article className="rounded-2xl border border-[#334155] bg-[#151F32] p-6 sm:p-8 shadow-lg shadow-black/20">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-lg border border-[#22D3EE]/30 bg-[#22D3EE]/10 px-3 py-1 font-mono text-xs font-medium text-[#22D3EE]">
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    {paper.publicationType}
                  </span>
                </div>

                <h3 className="mt-4 font-[family-name:var(--font-display)] text-xl font-bold text-[#F8FAFC] sm:text-2xl">
                  {paper.title}
                </h3>

                <div className="mt-4 rounded-xl border border-[#334155] bg-[#0F172A] p-5">
                  <p className="font-mono text-xs tracking-wider text-[#3B82F6] uppercase">
                    Abstract Overview
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                    {paper.abstract}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {paper.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-[#334155] bg-[#0F172A] px-3 py-1 text-xs font-medium text-[#CBD5E1]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-6 border-t border-[#334155] pt-5">
                  {paper.publicationUrl ? (
                    <a
                      href={paper.publicationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#3B82F6] px-4 py-2.5 text-sm font-semibold text-[#F8FAFC] transition-colors hover:bg-[#2563EB]"
                    >
                      <span>View Publication</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <div className="inline-flex items-start gap-2.5 rounded-lg border border-[#334155] bg-[#0F172A] px-4 py-2.5 text-xs text-[#CBD5E1]">
                      <FileText className="mt-0.5 h-4 w-4 shrink-0 text-[#3B82F6]" aria-hidden="true" />
                      <span>{paper.publicationUrlNote}</span>
                    </div>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
