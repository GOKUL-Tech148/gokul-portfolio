import { Briefcase, Calendar, MapPin, Sparkles } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { profile } from '../data/profile';

export function ExperienceSection() {
  return (
    <section id="experience" className="border-b border-[#334155] bg-[#0F172A]/70 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Experience"
            title="Industrial &amp; Quality Control Experience"
            description="Production and quality-assurance experience grounding my approach to reliability engineering, root-cause analysis, and applied AI."
          />
        </Reveal>

        <div className="relative space-y-8 before:absolute before:top-2 before:bottom-2 before:left-4 before:hidden before:w-px before:bg-[#334155] md:before:block md:pl-12">
          {profile.experience.map((job, index) => (
            <Reveal key={`${job.company}-${job.duration}`} delayMs={index * 90}>
              <article className="relative rounded-2xl border border-[#334155] bg-[#151F32] p-6 sm:p-8 shadow-lg shadow-black/20 transition-colors hover:border-[#3B82F6]/70">
                <span
                  aria-hidden="true"
                  className="absolute top-8 -left-10 hidden h-4 w-4 rounded-full border-2 border-[#3B82F6] bg-[#0F172A] md:block"
                />

                <div className="flex flex-col gap-4 border-b border-[#334155] pb-5 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-[#3B82F6]">
                      <Briefcase className="h-4 w-4" aria-hidden="true" />
                      <span className="text-sm font-semibold">{job.role}</span>
                    </div>
                    <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-xl font-bold text-[#F8FAFC] sm:text-2xl">
                      {job.company}
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-[#CBD5E1]">
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#334155] bg-[#0F172A] px-3 py-1.5 font-mono">
                      <Calendar className="h-3.5 w-3.5 text-[#3B82F6]" aria-hidden="true" />
                      {job.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#334155] bg-[#0F172A] px-3 py-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#3B82F6]" aria-hidden="true" />
                      {job.location}
                    </span>
                  </div>
                </div>

                <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[#CBD5E1]">
                  {job.responsibilities.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B82F6]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 rounded-xl border border-[#22D3EE]/25 bg-[#0B1120]/70 p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#22D3EE] uppercase">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Connection to AI &amp; Data-Driven Engineering</span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#CBD5E1]">
                    {job.aiConnection}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
