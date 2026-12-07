import { Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/profile';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#334155] bg-[#0B1120]">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#F8FAFC]">
              {profile.identity.name}
            </p>
            <p className="mt-1 text-sm text-[#CBD5E1]">{profile.identity.headline}</p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {profile.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-[#CBD5E1] transition-colors hover:text-[#3B82F6]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={profile.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="rounded-lg border border-[#334155] bg-[#151F32] p-2.5 text-[#CBD5E1] transition-colors hover:border-[#3B82F6] hover:text-[#3B82F6]"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={profile.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="rounded-lg border border-[#334155] bg-[#151F32] p-2.5 text-[#CBD5E1] transition-colors hover:border-[#3B82F6] hover:text-[#3B82F6]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={profile.contact.emailHref}
              aria-label="Send email"
              className="rounded-lg border border-[#334155] bg-[#151F32] p-2.5 text-[#CBD5E1] transition-colors hover:border-[#3B82F6] hover:text-[#3B82F6]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-[#334155] pt-6 flex flex-col gap-2 text-xs text-[#CBD5E1]/80 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear} {profile.identity.name}. All rights reserved.
          </p>
          <p>{profile.contact.location}</p>
        </div>
      </div>
    </footer>
  );
}
