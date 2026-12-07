import { ArrowDownRight, Cpu, ExternalLink, Github, Linkedin, MapPin, ShieldCheck } from 'lucide-react';
import heroEngineeringImg from '../assets/hero-engineering.jpg';
import { profile } from '../data/profile';

export function HeroSection() {
  const currentEducation = profile.education[0];

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#334155] pt-28 pb-20 sm:pt-36 sm:pb-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-gradient-to-b from-[#3B82F6]/10 via-[#0F172A]/20 to-transparent"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="animate-fade-up lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#334155] bg-[#151F32] px-3.5 py-1.5 text-xs font-medium text-[#CBD5E1]">
              <MapPin className="h-3.5 w-3.5 text-[#3B82F6]" aria-hidden="true" />
              <span>{profile.contact.location}</span>
            </div>

            <h1 className="mt-6 font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-[#F8FAFC] sm:text-5xl lg:text-6xl">
              {profile.identity.name}
            </h1>

            <p className="mt-4 text-lg font-medium text-[#3B82F6] sm:text-xl">
              {profile.identity.headline}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
              {profile.identity.heroIntro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-[#3B82F6] px-5 py-3 text-sm font-semibold text-[#F8FAFC] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
              >
                <span>View My Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={profile.contact.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#334155] bg-[#151F32] px-5 py-3 text-sm font-semibold text-[#F8FAFC] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3B82F6] hover:text-[#3B82F6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
              >
                <span>View Resume</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-8 flex items-center gap-3">
              <span className="text-xs font-medium tracking-wider text-[#CBD5E1] uppercase">
                Connect
              </span>
              <span className="h-px w-6 bg-[#334155]" aria-hidden="true" />
              <a
                href={profile.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex items-center gap-2 rounded-lg border border-[#334155] bg-[#151F32] px-3 py-2 text-xs font-medium text-[#CBD5E1] transition-colors hover:border-[#3B82F6] hover:text-[#3B82F6]"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={profile.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex items-center gap-2 rounded-lg border border-[#334155] bg-[#151F32] px-3 py-2 text-xs font-medium text-[#CBD5E1] transition-colors hover:border-[#3B82F6] hover:text-[#3B82F6]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          <div className="animate-fade-up lg:col-span-5" style={{ animationDelay: '120ms' }}>
            <div className="animate-float-slow overflow-hidden rounded-2xl border border-[#334155] bg-[#151F32] shadow-xl shadow-black/30">
              <div className="group relative aspect-[16/9] w-full overflow-hidden border-b border-[#334155] bg-[#0B1120]">
                <img
                  src={heroEngineeringImg}
                  alt="Precision mechanical engineering transitioning into an AI neural network lattice"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151F32] via-transparent to-transparent opacity-80"
                />
                <div className="absolute right-4 bottom-3 left-4 flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold tracking-wider text-[#3B82F6] uppercase">
                    Engineering Profile
                  </span>
                  <span className="rounded-md border border-[#334155] bg-[#0B1120]/90 px-2.5 py-1 font-mono text-[11px] text-[#CBD5E1] backdrop-blur-sm">
                    {currentEducation.yearSemester}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div className="space-y-3.5">
                  <div className="flex items-start gap-3.5 rounded-xl border border-[#334155] bg-[#0F172A] p-4">
                    <div className="rounded-lg bg-[#22D3EE]/10 p-2 text-[#22D3EE]">
                      <Cpu className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h2 className="text-sm font-semibold text-[#F8FAFC]">
                        AI &amp; ML Engineering
                      </h2>
                      <p className="mt-1 text-xs leading-relaxed text-[#CBD5E1]">
                        {currentEducation.degree} at {currentEducation.institution}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 rounded-xl border border-[#334155] bg-[#0F172A] p-4">
                    <div className="rounded-lg bg-[#3B82F6]/15 p-2 text-[#3B82F6]">
                      <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h2 className="text-sm font-semibold text-[#F8FAFC]">
                        Industrial Quality &amp; Manufacturing
                      </h2>
                      <p className="mt-1 text-xs leading-relaxed text-[#CBD5E1]">
                        Mechanical Engineering Diploma (90%) with QA/QC experience at Larsen &amp;
                        Toubro and Turbo Energy Pvt. Ltd.
                      </p>
                    </div>
                  </div>
                </div>

                <p className="mt-4 border-t border-[#334155] pt-4 text-xs leading-relaxed text-[#CBD5E1]">
                  {profile.identity.identityStatement}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
