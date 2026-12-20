/* ==========================================================================
   NFLY — SVG icon library
   Clean, geometric, single-stroke icons for the technology brand.
   ========================================================================== */

export function IconNfc({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="10" width="24" height="20" rx="3" stroke="currentColor" strokeWidth="1.5" />
      <path d="M16 22v-4a4 4 0 014-4v0a4 4 0 014 4v4" stroke="var(--nfly-cyan)" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="20" cy="22" r="1.5" fill="var(--nfly-cyan)" />
    </svg>
  );
}

export function IconExperience({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="6" width="20" height="28" rx="3" stroke="currentColor" strokeWidth="1.5" />
      <line x1="10" y1="11" x2="30" y2="11" stroke="currentColor" strokeWidth="1" opacity="0.3" />
      <line x1="10" y1="29" x2="30" y2="29" stroke="currentColor" strokeWidth="1" opacity="0.3" />
      <circle cx="20" cy="32" r="1" fill="currentColor" opacity="0.4" />
      <rect x="14" y="15" width="12" height="2" rx="1" fill="var(--nfly-blue)" opacity="0.6" />
      <rect x="14" y="19" width="8" height="2" rx="1" fill="var(--nfly-blue)" opacity="0.4" />
      <rect x="14" y="23" width="10" height="2" rx="1" fill="var(--nfly-blue)" opacity="0.3" />
    </svg>
  );
}

export function IconPlatform({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="14" width="28" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <line x1="20" y1="14" x2="20" y2="30" stroke="currentColor" strokeWidth="1" opacity="0.2" />
      <line x1="6" y1="22" x2="34" y2="22" stroke="currentColor" strokeWidth="1" opacity="0.2" />
      <circle cx="13" cy="18" r="2" stroke="var(--nfly-cyan)" strokeWidth="1.2" />
      <circle cx="27" cy="18" r="2" stroke="var(--nfly-blue)" strokeWidth="1.2" />
      <circle cx="13" cy="26" r="2" stroke="var(--nfly-blue)" strokeWidth="1.2" />
      <circle cx="27" cy="26" r="2" stroke="var(--nfly-cyan)" strokeWidth="1.2" />
      <line x1="20" y1="8" x2="20" y2="14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="20" cy="8" r="2" stroke="var(--nfly-cyan)" strokeWidth="1.2" fill="none" />
    </svg>
  );
}

export function IconIntegration({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 20h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M20 12v16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <rect x="8" y="8" width="8" height="8" rx="2" stroke="var(--nfly-blue)" strokeWidth="1.2" />
      <rect x="24" y="8" width="8" height="8" rx="2" stroke="var(--nfly-cyan)" strokeWidth="1.2" />
      <rect x="8" y="24" width="8" height="8" rx="2" stroke="var(--nfly-cyan)" strokeWidth="1.2" />
      <rect x="24" y="24" width="8" height="8" rx="2" stroke="var(--nfly-blue)" strokeWidth="1.2" />
    </svg>
  );
}

export function IconArrowRight({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconTap({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="20" cy="20" r="4" stroke="var(--nfly-cyan)" strokeWidth="1.5" />
      <path d="M20 12a8 8 0 018 8" stroke="var(--nfly-blue)" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
      <path d="M20 8a12 12 0 0112 12" stroke="var(--nfly-blue)" strokeWidth="1.2" strokeLinecap="round" opacity="0.3" />
      <path d="M20 28a8 8 0 01-8-8" stroke="var(--nfly-blue)" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
      <path d="M20 32a12 12 0 01-12-12" stroke="var(--nfly-blue)" strokeWidth="1.2" strokeLinecap="round" opacity="0.3" />
    </svg>
  );
}

export function IconDashboard({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="8" width="28" height="20" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <line x1="6" y1="14" x2="34" y2="14" stroke="currentColor" strokeWidth="1" opacity="0.3" />
      <rect x="10" y="17" width="4" height="7" rx="1" fill="var(--nfly-cyan)" opacity="0.5" />
      <rect x="16" y="19" width="4" height="5" rx="1" fill="var(--nfly-blue)" opacity="0.5" />
      <rect x="22" y="16" width="4" height="8" rx="1" fill="var(--nfly-cyan)" opacity="0.7" />
      <rect x="28" y="18" width="4" height="6" rx="1" fill="var(--nfly-blue)" opacity="0.4" />
      <line x1="14" y1="32" x2="26" y2="32" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="20" y1="28" x2="20" y2="32" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function IconShield({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 6l12 5v9c0 7-5.5 12-12 14C13.5 32 8 27 8 20v-9l12-5z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M15 20l3 3 7-7" stroke="var(--nfly-cyan)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconWave({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M6 25c4-8 8 8 12 0s8 8 12 0s4-8 4-8" stroke="var(--nfly-blue)" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
      <path d="M6 20c4-8 8 8 12 0s8 8 12 0s4-8 4-8" stroke="var(--nfly-cyan)" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M6 15c4-8 8 8 12 0s8 8 12 0s4-8 4-8" stroke="var(--nfly-blue)" strokeWidth="1.5" strokeLinecap="round" opacity="0.3" />
    </svg>
  );
}
