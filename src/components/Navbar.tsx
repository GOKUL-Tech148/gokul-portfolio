import { useEffect, useState } from 'react';
import { ExternalLink, Menu, X } from 'lucide-react';
import { profile } from '../data/profile';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeHref, setActiveHref] = useState('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = profile.navigation.map((item) => item.href.replace('#', ''));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#334155] bg-[#0B1120]/90 backdrop-blur-md shadow-lg shadow-black/25'
          : 'bg-transparent'
      }`}
    >
      <div
        aria-hidden="true"
        className="h-[2px] bg-gradient-to-r from-[#3B82F6] to-[#22D3EE] transition-[width] duration-150 ease-out"
        style={{ width: `${scrollProgress}%` }}
      />

      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B82F6] rounded-md"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#3B82F6]/40 bg-[#3B82F6]/15 font-mono text-sm font-semibold text-[#3B82F6] transition-colors group-hover:border-[#3B82F6] group-hover:bg-[#3B82F6]/25">
            {profile.identity.shortName}
          </span>
          <span className="font-[family-name:var(--font-display)] text-base font-semibold tracking-wide">
            {profile.identity.name}
          </span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {profile.navigation.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`rounded-md px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] ${
                  isActive
                    ? 'bg-[#151F32] text-[#3B82F6]'
                    : 'text-[#CBD5E1] hover:bg-[#151F32] hover:text-[#3B82F6]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <a
            href={profile.contact.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-3 inline-flex items-center gap-1.5 rounded-lg border border-[#3B82F6]/50 bg-[#3B82F6]/15 px-3.5 py-2 text-sm font-medium text-[#F8FAFC] transition-all hover:border-[#3B82F6] hover:bg-[#3B82F6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
          >
            <span>View Resume</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex items-center justify-center rounded-lg border border-[#334155] bg-[#151F32] p-2 text-[#F8FAFC] transition-colors hover:border-[#3B82F6] hover:text-[#3B82F6] md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </nav>

      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="border-b border-[#334155] bg-[#0F172A]/95 backdrop-blur-lg md:hidden"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6">
            {profile.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  activeHref === item.href
                    ? 'bg-[#151F32] text-[#3B82F6]'
                    : 'text-[#CBD5E1] hover:bg-[#151F32] hover:text-[#3B82F6]'
                }`}
              >
                {item.label}
              </a>
            ))}
            <a
              href={profile.contact.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleNavClick}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-[#3B82F6] px-4 py-2.5 text-sm font-semibold text-[#F8FAFC] transition-colors hover:bg-[#2563EB]"
            >
              <span>View Resume</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
