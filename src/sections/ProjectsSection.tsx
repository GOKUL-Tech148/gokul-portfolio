import { useState } from 'react';
import { Activity, Brain, CheckCircle2, ChevronRight, Layers } from 'lucide-react';
import brainMriImg from '../assets/project-brain-mri.jpg';
import predictiveMaintenanceImg from '../assets/project-predictive-maintenance.jpg';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { profile } from '../data/profile';

const projectIcons = [Activity, Brain];

const projectMedia: Record<string, { src: string; alt: string }> = {
  'predictive-maintenance': {
    src: predictiveMaintenanceImg,
    alt: 'Industrial turbine machinery with predictive maintenance diagnostic mesh and sensor waveforms',
  },
  'brain-tumor-detection': {
    src: brainMriImg,
    alt: 'Axial brain MRI scan with convolutional neural network feature-extraction grid',
  },
};

export function ProjectsSection() {
  const [selectedId, setSelectedId] = useState<string>(profile.projects[0]?.id ?? '');

  return (
    <section id="projects" className="border-b border-[#334155] bg-[#0F172A]/70 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Projects"
            title="Applied Machine Learning &amp; Deep Learning"
            description="Engineering-focused AI/ML projects spanning industrial predictive maintenance and medical image classification."
          />
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-2">
          {profile.projects.map((project, index) => {
            const Icon = projectIcons[index % projectIcons.length];
            const media = projectMedia[project.id];
            const isSelected = selectedId === project.id;

            return (
              <Reveal key={project.id} delayMs={index * 90}>
                <article
                  className={`group flex h-full flex-col justify-between overflow-hidden rounded-2xl border bg-[#151F32] shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-1 ${
                    isSelected
                      ? 'border-[#3B82F6]'
                      : 'border-[#334155] hover:border-[#3B82F6]/70'
                  }`}
                >
                  <div>
                    {media && (
                      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#334155] bg-[#0B1120]">
                        <img
                          src={media.src}
                          alt={media.alt}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151F32]/85 via-transparent to-transparent"
                        />
                        <span className="absolute bottom-3 left-5 inline-flex items-center gap-2 rounded-lg border border-[#22D3EE]/35 bg-[#0B1120]/85 px-3 py-1 font-mono text-xs text-[#22D3EE] backdrop-blur-sm">
                          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                          {project.category}
                        </span>
                      </div>
                    )}

                    <div className="p-6 sm:p-8">
                      <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#F8FAFC] sm:text-2xl">
                        {project.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                        {project.summary}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-[#334155] bg-[#0F172A] px-2.5 py-1 font-mono text-xs text-[#CBD5E1]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-[#334155] px-6 py-5 sm:px-8">
                    <a
                      href={`#project-detail-${project.id}`}
                      onClick={() => setSelectedId(project.id)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3B82F6] transition-colors hover:text-[#60A5FA]"
                    >
                      <span>Read Project Details</span>
                      <ChevronRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-12 space-y-6">
          {profile.projects.map((project, index) => (
            <Reveal key={`detail-${project.id}`} delayMs={index * 60}>
              <article
                id={`project-detail-${project.id}`}
                className="scroll-mt-24 rounded-2xl border border-[#334155] bg-[#151F32] p-6 sm:p-8 shadow-lg shadow-black/20"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#334155] pb-4">
                  <div className="flex items-center gap-2.5">
                    <Layers className="h-4 w-4 text-[#3B82F6]" aria-hidden="true" />
                    <span className="font-mono text-xs font-semibold tracking-wider text-[#3B82F6] uppercase">
                      Project Detail
                    </span>
                  </div>
                  <span className="text-xs text-[#CBD5E1]">{project.category}</span>
                </div>

                <h4 className="mt-4 font-[family-name:var(--font-display)] text-lg font-bold text-[#F8FAFC] sm:text-xl">
                  {project.title}
                </h4>

                <div className="mt-6 grid gap-6 lg:grid-cols-12">
                  <div className="lg:col-span-7">
                    <h5 className="text-xs font-semibold tracking-wider text-[#CBD5E1] uppercase">
                      Workflow &amp; Implementation Stages
                    </h5>
                    <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#CBD5E1]">
                      {project.workflow.map((step) => (
                        <li key={step} className="flex items-start gap-2.5">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#3B82F6]"
                            aria-hidden="true"
                          />
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-5 lg:col-span-5">
                    {project.evaluationMetrics && project.evaluationMetrics.length > 0 && (
                      <div className="rounded-xl border border-[#334155] bg-[#0F172A] p-4">
                        <h5 className="text-xs font-semibold tracking-wider text-[#CBD5E1] uppercase">
                          Evaluation Metrics Used
                        </h5>
                        <div className="mt-2.5 flex flex-wrap gap-2">
                          {project.evaluationMetrics.map((metric) => (
                            <span
                              key={metric}
                              className="rounded-md border border-[#22D3EE]/30 bg-[#22D3EE]/10 px-2.5 py-1 font-mono text-xs text-[#22D3EE]"
                            >
                              {metric}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="rounded-xl border border-[#334155] bg-[#0F172A] p-4">
                      <h5 className="text-xs font-semibold tracking-wider text-[#CBD5E1] uppercase">
                        Engineering Relevance
                      </h5>
                      <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                        {project.industrialRelevance}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
