import { ExternalLink, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { profile } from '../data/profile';

export function ContactSection() {
  return (
    <section id="contact" className="bg-[#0F172A]/70 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Contact"
            title="Get in Touch"
            description="Open to campus placements, software engineering internships, AI/ML internships, and entry-level engineering roles."
          />
        </Reveal>

        <Reveal>
          <div className="grid gap-6 rounded-2xl border border-[#334155] bg-[#151F32] p-6 sm:p-8 shadow-lg shadow-black/20 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-7">
              <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#F8FAFC]">
                Direct Contact Details
              </h3>

              <div className="grid gap-3 pt-2 sm:grid-cols-2">
                <a
                  href={profile.contact.emailHref}
                  className="flex items-start gap-3.5 rounded-xl border border-[#334155] bg-[#0F172A] p-4 transition-colors hover:border-[#3B82F6]"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#3B82F6]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-medium text-[#CBD5E1]">Email</p>
                    <p className="mt-0.5 text-sm font-medium text-[#F8FAFC] break-all">
                      {profile.contact.email}
                    </p>
                  </div>
                </a>

                <a
                  href={profile.contact.phoneHref}
                  className="flex items-start gap-3.5 rounded-xl border border-[#334155] bg-[#0F172A] p-4 transition-colors hover:border-[#3B82F6]"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#3B82F6]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-medium text-[#CBD5E1]">Phone</p>
                    <p className="mt-0.5 text-sm font-medium text-[#F8FAFC]">
                      {profile.contact.phone}
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 rounded-xl border border-[#334155] bg-[#0F172A] p-4 sm:col-span-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#3B82F6]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-medium text-[#CBD5E1]">Location</p>
                    <p className="mt-0.5 text-sm font-medium text-[#F8FAFC]">
                      {profile.contact.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between border-t border-[#334155] pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8 lg:col-span-5">
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#F8FAFC]">
                  Profiles &amp; Resume
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                  Connect on LinkedIn or GitHub, or review my full resume directly.
                </p>

                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={profile.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-[#334155] bg-[#0F172A] px-4 py-2.5 text-sm font-medium text-[#CBD5E1] transition-colors hover:border-[#3B82F6] hover:text-[#3B82F6]"
                  >
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                    <span>LinkedIn</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>

                  <a
                    href={profile.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-[#334155] bg-[#0F172A] px-4 py-2.5 text-sm font-medium text-[#CBD5E1] transition-colors hover:border-[#3B82F6] hover:text-[#3B82F6]"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>GitHub</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="mt-6">
                <a
                  href={profile.contact.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#3B82F6] px-5 py-2.5 text-sm font-semibold text-[#F8FAFC] transition-colors hover:bg-[#2563EB]"
                >
                  <span>View Resume</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
