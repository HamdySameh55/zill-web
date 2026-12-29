import type { SVGProps } from 'react';

export type IconName =
  | 'dashboard'
  | 'pulse'
  | 'clock'
  | 'alert'
  | 'bell'
  | 'users'
  | 'user'
  | 'logout'
  | 'shield'
  | 'shieldCheck'
  | 'lock'
  | 'check'
  | 'checkCircle'
  | 'plus'
  | 'chevronRight'
  | 'chevronDown'
  | 'arrowLeft'
  | 'arrowRight'
  | 'x'
  | 'signal'
  | 'sun'
  | 'moon'
  | 'globe'
  | 'settings';

interface IconProps extends SVGProps<SVGSVGElement> {
  name: IconName;
  size?: number;
  strokeWidth?: number;
}

const PATHS: Record<IconName, React.ReactNode> = {
  dashboard: (
    <>
      <rect x="3" y="3" width="7.5" height="7.5" rx="2" />
      <rect x="13.5" y="3" width="7.5" height="7.5" rx="2" />
      <rect x="3" y="13.5" width="7.5" height="7.5" rx="2" />
      <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2" />
    </>
  ),
  pulse: <path d="M20 9 L16 9 L13 18 L7 0 L4 9 L0 9" transform="translate(2 3)" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7 L12 12 L15.5 14.5" />
    </>
  ),
  alert: (
    <>
      <path d="M12 3 L22 20 L2 20 Z" />
      <path d="M12 11 L12 16" />
      <circle cx="12" cy="18.4" r="0.6" fill="currentColor" stroke="none" />
    </>
  ),
  bell: (
    <>
      <path d="M6 8 C6 4.7 8.7 2 12 2 C15.3 2 18 4.7 18 8 C18 14 21 16 21 16 L3 16 C3 16 6 14 6 8 Z" />
      <circle cx="12" cy="19.4" r="1.6" />
    </>
  ),
  users: (
    <>
      <circle cx="12" cy="7.9" r="4" />
      <path d="M4 21 C4 17.2 7.4 14 12 14 C16.6 14 20 17.2 20 21" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="7" r="4" />
      <path d="M4 20.5 C4 16.7 7.4 13.5 12 13.5 C16.6 13.5 20 16.7 20 20.5" />
    </>
  ),
  logout: (
    <>
      <path d="M9 4 L4 4 L4 20 L9 20" />
      <path d="M15 12 L20 12 M16 8 L20 12 L16 16" />
    </>
  ),
  shield: <path d="M12 3 L20 6 L20 12 C20 17 16.5 20.2 12 22 C7.5 20.2 4 17 4 12 L4 6 Z" />,
  shieldCheck: (
    <>
      <path d="M12 3 L20 6 L20 12 C20 17 16.5 20.2 12 22 C7.5 20.2 4 17 4 12 L4 6 Z" />
      <path d="M8.5 12.5 L11 15 L15.5 9.5" />
    </>
  ),
  lock: (
    <>
      <rect x="5" y="11" width="14" height="10" rx="2.5" />
      <path d="M8 11 L8 7 C8 4.8 9.8 3 12 3 C14.2 3 16 4.8 16 7 L16 11" />
      <circle cx="12" cy="15" r="1" fill="currentColor" stroke="none" />
      <path d="M12 16 L12 18.4" />
    </>
  ),
  check: <path d="M20 6 L9 17 L4 12" />,
  checkCircle: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M8.5 12.5 L11 15 L15.5 9.5" />
    </>
  ),
  plus: <path d="M12 5 L12 19 M5 12 L19 12" />,
  chevronRight: <path d="M9 6 L15 12 L9 18" />,
  chevronDown: <path d="M6 9 L12 15 L18 9" />,
  arrowLeft: <path d="M19 12 L5 12 M12 19 L5 12 L12 5" />,
  arrowRight: <path d="M5 12 L19 12 M12 5 L19 12 L12 19" />,
  x: <path d="M18 6 L6 18 M18 18 L6 6" />,
  signal: (
    <>
      <rect x="4" y="13.5" width="3.5" height="6.5" rx="1.2" fill="currentColor" stroke="none" />
      <rect x="10.25" y="9" width="3.5" height="11" rx="1.2" fill="currentColor" stroke="none" />
      <rect x="16.5" y="4.5" width="3.5" height="15.5" rx="1.2" fill="currentColor" stroke="none" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2 L12 4 M12 20 L12 22 M2 12 L4 12 M20 12 L22 12 M4.9 4.9 L6.3 6.3 M17.7 17.7 L19.1 19.1 M19.1 4.9 L17.7 6.3 M6.3 17.7 L4.9 19.1" />
    </>
  ),
  moon: <path d="M20 14.5 A8.5 8.5 0 0 1 9.5 4 A8.5 8.5 0 1 0 20 14.5 Z" />,
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12 L21 12" />
      <path d="M12 3 C14.5 6 15.5 9 15.5 12 C15.5 15 14.5 18 12 21 C9.5 18 8.5 15 8.5 12 C8.5 9 9.5 6 12 3 Z" />
    </>
  ),
  settings: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82-.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />,
    </>
  ),
};

export function Icon({ name, size = 20, strokeWidth = 1.8, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      {PATHS[name]}
    </svg>
  );
}
