import { Calendar, GraduationCap } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { profile } from '../data/profile';

export function EducationSection() {
  return (
    <section id="education" className="border-b border-[#334155] bg-[#0B1120]/60 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Education"
            title="Academic Foundation"
            description="Dual engineering background spanning Mechanical Engineering and Computer Science (Artificial Intelligence & Machine Learning)."
          />
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {profile.education.map((edu, index) => (
            <Reveal key={edu.degree} delayMs={index * 80}>
              <article className="flex h-full flex-col justify-between rounded-2xl border border-[#334155] bg-[#151F32] p-6 sm:p-8 shadow-lg shadow-black/20 transition-colors hover:border-[#3B82F6]/70">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 rounded-lg border border-[#3B82F6]/30 bg-[#3B82F6]/15 px-3 py-1 font-mono text-xs font-medium text-[#3B82F6]">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      {edu.duration}
                    </span>
                    <span className="rounded-lg border border-[#334155] bg-[#0F172A] px-3 py-1 font-mono text-xs font-semibold text-[#F8FAFC]">
                      {edu.scoreLabel}: {edu.scoreValue}
                    </span>
                  </div>

                  <div className="mt-5 flex items-start gap-3">
                    <div className="mt-1 shrink-0 rounded-lg border border-[#334155] bg-[#0F172A] p-2 text-[#3B82F6]">
                      <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold leading-snug text-[#F8FAFC]">
                        {edu.degree}
                      </h3>
                      <p className="mt-1.5 text-sm font-medium text-[#CBD5E1]">{edu.institution}</p>
                      {edu.yearSemester && (
                        <p className="mt-1 font-mono text-xs text-[#22D3EE]">{edu.yearSemester}</p>
                      )}
                    </div>
                  </div>

                  <ul className="mt-5 space-y-2 border-t border-[#334155] pt-4 text-sm leading-relaxed text-[#CBD5E1]">
                    {edu.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B82F6]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
