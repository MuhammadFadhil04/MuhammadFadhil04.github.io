function SvgIcon({ children, size = 18, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {children}
    </svg>
  );
}

export function ArrowUpRightIcon({ size = 16, className = "" }) {
  return (
    <SvgIcon size={size} className={className}>
      <path d="M7 17L17 7" />
      <path d="M7 7h10v10" />
    </SvgIcon>
  );
}

export function ArrowDownIcon({ size = 16, className = "" }) {
  return (
    <SvgIcon size={size} className={className}>
      <path d="M12 5v14" />
      <path d="m19 12-7 7-7-7" />
    </SvgIcon>
  );
}

export function ArrowLeftIcon({ size = 16, className = "" }) {
  return (
    <SvgIcon size={size} className={className}>
      <path d="M19 12H5" />
      <path d="m12 19-7-7 7-7" />
    </SvgIcon>
  );
}

export function ArrowUpIcon({ size = 16, className = "" }) {
  return (
    <SvgIcon size={size} className={className}>
      <path d="M12 19V5" />
      <path d="m5 12 7-7 7 7" />
    </SvgIcon>
  );
}

export function ChevronLeftIcon({ size = 20, className = "" }) {
  return (
    <SvgIcon size={size} className={className}>
      <path d="m15 18-6-6 6-6" />
    </SvgIcon>
  );
}

export function ChevronRightIcon({ size = 20, className = "" }) {
  return (
    <SvgIcon size={size} className={className}>
      <path d="m9 18 6-6-6-6" />
    </SvgIcon>
  );
}

export function CloseIcon({ size = 20, className = "" }) {
  return (
    <SvgIcon size={size} className={className}>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </SvgIcon>
  );
}

export function MenuIcon({ size = 22, className = "" }) {
  return (
    <SvgIcon size={size} className={className}>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </SvgIcon>
  );
}

export function CodeIcon({ size = 18, className = "" }) {
  return (
    <SvgIcon size={size} className={className}>
      <path d="m16 18 6-6-6-6" />
      <path d="m8 6-6 6 6 6" />
    </SvgIcon>
  );
}

export function BarChartIcon({ size = 18, className = "" }) {
  return (
    <SvgIcon size={size} className={className}>
      <path d="M3 3v18h18" />
      <path d="M18 17V9" />
      <path d="M13 17V5" />
      <path d="M8 17v-3" />
    </SvgIcon>
  );
}

export function CpuIcon({ size = 18, className = "" }) {
  return (
    <SvgIcon size={size} className={className}>
      <rect x="6" y="6" width="12" height="12" rx="2" />
      <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" />
    </SvgIcon>
  );
}

export function ShieldCheckIcon({ size = 18, className = "" }) {
  return (
    <SvgIcon size={size} className={className}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </SvgIcon>
  );
}

export function LayersIcon({ size = 18, className = "" }) {
  return (
    <SvgIcon size={size} className={className}>
      <path d="m12 2 10 5-10 5L2 7l10-5Z" />
      <path d="m2 12 10 5 10-5" />
      <path d="m2 17 10 5 10-5" />
    </SvgIcon>
  );
}

export function GraduationCapIcon({ size = 18, className = "" }) {
  return (
    <SvgIcon size={size} className={className}>
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c3 3 9 3 12 0v-5" />
    </SvgIcon>
  );
}

export function MapPinIcon({ size = 18, className = "" }) {
  return (
    <SvgIcon size={size} className={className}>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </SvgIcon>
  );
}

export function SparklesIcon({ size = 18, className = "" }) {
  return (
    <SvgIcon size={size} className={className}>
      <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z" />
    </SvgIcon>
  );
}

export function MailIcon({ size = 18, className = "" }) {
  return (
    <SvgIcon size={size} className={className}>
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </SvgIcon>
  );
}

export function CopyIcon({ size = 16, className = "" }) {
  return (
    <SvgIcon size={size} className={className}>
      <rect width="14" height="14" x="8" y="8" rx="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </SvgIcon>
  );
}

export function CheckIcon({ size = 16, className = "" }) {
  return (
    <SvgIcon size={size} className={className}>
      <path d="M20 6 9 17l-5-5" />
    </SvgIcon>
  );
}

export function ExpandIcon({ size = 16, className = "" }) {
  return (
    <SvgIcon size={size} className={className}>
      <path d="M15 3h6v6" />
      <path d="M9 21H3v-6" />
      <path d="M21 3l-7 7" />
      <path d="M3 21l7-7" />
    </SvgIcon>
  );
}

export function ImageIcon({ size = 16, className = "" }) {
  return (
    <SvgIcon size={size} className={className}>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <circle cx="9" cy="9" r="2" />
      <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
    </SvgIcon>
  );
}
