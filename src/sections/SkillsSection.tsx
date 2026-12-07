import { BrainCircuit, Code2, Layers, Wrench } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { profile } from '../data/profile';

const categoryIcons = [Code2, BrainCircuit, Layers, Wrench];

export function SkillsSection() {
  return (
    <section id="skills" className="border-b border-[#334155] bg-[#0B1120]/60 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Technical Skills"
            title="Core Stack &amp; AI/ML Capabilities"
            description="Focused toolkit across data engineering, machine learning, deep learning frameworks, and analytics."
          />
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2">
          {profile.skills.map((category, index) => {
            const Icon = categoryIcons[index % categoryIcons.length];
            const isAiCategory = index === 1;
            return (
              <Reveal key={category.title} delayMs={index * 75}>
                <div className="flex h-full flex-col rounded-2xl border border-[#334155] bg-[#151F32] p-6 sm:p-7 shadow-lg shadow-black/20 transition-colors hover:border-[#3B82F6]/70">
                  <div className="flex items-start gap-3.5">
                    <div
                      className={`rounded-xl border p-2.5 ${
                        isAiCategory
                          ? 'border-[#22D3EE]/30 bg-[#22D3EE]/10 text-[#22D3EE]'
                          : 'border-[#3B82F6]/30 bg-[#3B82F6]/15 text-[#3B82F6]'
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#F8FAFC]">
                        {category.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#CBD5E1]">{category.subtitle}</p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2.5">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-[#334155] bg-[#0F172A] px-3.5 py-1.5 text-sm font-medium text-[#CBD5E1] transition-colors hover:border-[#3B82F6] hover:text-[#F8FAFC]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
