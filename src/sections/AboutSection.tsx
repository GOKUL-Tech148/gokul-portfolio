import { Cog, LineChart, ShieldCheck } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { profile } from '../data/profile';

const highlightIcons = [Cog, ShieldCheck, LineChart];

export function AboutSection() {
  return (
    <section id="about" className="border-b border-[#334155] bg-[#0F172A]/70 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="About Me"
            title="Where Industrial Engineering Meets Artificial Intelligence"
            description="Combining hands-on manufacturing and quality-control discipline with modern computer science and AI/ML capabilities."
          />
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="h-full rounded-2xl border border-[#334155] bg-[#151F32] p-6 sm:p-8 shadow-lg shadow-black/20">
              <p className="font-mono text-xs font-semibold tracking-wider text-[#3B82F6] uppercase">
                Professional Summary
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#CBD5E1]">
                {profile.identity.summary}
              </p>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7 lg:grid-cols-1">
            {profile.aboutHighlights.map((item, index) => {
              const Icon = highlightIcons[index % highlightIcons.length];
              const isAiHighlight = index === 2;
              return (
                <Reveal key={item.title} delayMs={index * 70}>
                  <div className="flex h-full items-start gap-4 rounded-2xl border border-[#334155] bg-[#151F32] p-5 transition-colors hover:border-[#3B82F6]/70">
                    <div
                      className={`shrink-0 rounded-xl border p-2.5 ${
                        isAiHighlight
                          ? 'border-[#22D3EE]/30 bg-[#22D3EE]/10 text-[#22D3EE]'
                          : 'border-[#3B82F6]/30 bg-[#3B82F6]/15 text-[#3B82F6]'
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-[#F8FAFC]">{item.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#CBD5E1]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
