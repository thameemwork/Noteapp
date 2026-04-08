// All SVG icons in the indigo illustration style (stroke: #ff6b21, fill: #fff4ef / #ffe0d0)
interface IconProps {
  size?: number;
  className?: string;
}

// Notes page icon - document with lines
export function NotesIcon({ size = 18, className = "" }: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={size} height={size} className={className} fill="none">
      <rect x="4" y="2" width="16" height="20" rx="3" fill="#fff4ef" stroke="#ff6b21" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8 7h8M8 11h8M8 15h5" stroke="#ffb899" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

// Analytics icon - bar chart
export function AnalyticsIcon({ size = 18, className = "" }: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={size} height={size} className={className} fill="none">
      <rect x="3" y="3" width="18" height="18" rx="3" fill="#fff4ef" stroke="#ff6b21" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="7" y="12" width="2.5" height="5" rx="0.5" fill="#ffe0d0" stroke="#ff6b21" strokeWidth="1" />
      <rect x="10.75" y="9" width="2.5" height="8" rx="0.5" fill="#ffe0d0" stroke="#ff6b21" strokeWidth="1" />
      <rect x="14.5" y="7" width="2.5" height="10" rx="0.5" fill="#ffe0d0" stroke="#ff6b21" strokeWidth="1" />
    </svg>
  );
}

// Sun icon - light mode
export function SunIcon({ size = 18, className = "" }: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={size} height={size} className={className} fill="none">
      <circle cx="12" cy="12" r="4.5" fill="#ffe0d0" stroke="#ff6b21" strokeWidth="1.5" />
      <path d="M12 2.5v2M12 19.5v2M3.5 12h2M18.5 12h2M5.64 5.64l1.41 1.41M16.95 16.95l1.41 1.41M5.64 18.36l1.41-1.41M16.95 7.05l1.41-1.41" stroke="#ff6b21" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

// Moon icon - dark mode
export function MoonIcon({ size = 18, className = "" }: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={size} height={size} className={className} fill="none">
      <path d="M21 12.79A9 9 0 0111.21 3a7 7 0 100 18A9 9 0 0021 12.79z" fill="#ffe0d0" stroke="#ff6b21" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Bell icon - notifications
export function BellIcon({ size = 18, className = "" }: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={size} height={size} className={className} fill="none">
      <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9z" fill="#fff4ef" stroke="#ff6b21" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13.73 21a2 2 0 01-3.46 0" stroke="#ff6b21" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Search icon - magnifier
export function SearchIcon({ size = 18, className = "" }: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={size} height={size} className={className} fill="none">
      <circle cx="10.5" cy="10.5" r="6.5" fill="#fff4ef" stroke="#ff6b21" strokeWidth="1.5" />
      <path d="M15.5 15.5L21 21" stroke="#ff6b21" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

// Pin icon - pinned note
export function PinIcon({ size = 16, className = "" }: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={size} height={size} className={className} fill="none">
      <path d="M9 2h6l1 7h2v2l-3.5 1L12 22l-2.5-10L6 11V9h2l1-7z" fill="#ffe0d0" stroke="#ff6b21" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Unpin icon
export function UnpinIcon({ size = 16, className = "" }: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={size} height={size} className={className} fill="none">
      <path d="M9 2h6l1 7h2v2l-3.5 1L12 22l-2.5-10L6 11V9h2l1-7z" fill="#fff4ef" stroke="#ffb899" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 4l16 16" stroke="#ff6b21" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

// Edit icon - pencil
export function EditIcon({ size = 16, className = "" }: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={size} height={size} className={className} fill="none">
      <path d="M17 3a2.83 2.83 0 014 4L7.5 20.5 2 22l1.5-5.5L17 3z" fill="#ffe0d0" stroke="#ff6b21" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15 5l4 4" stroke="#ff6b21" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

// Delete icon - trash
export function TrashIcon({ size = 16, className = "" }: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={size} height={size} className={className} fill="none">
      <path d="M3 6h18" stroke="#ff6b21" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M5 6l1 14a2 2 0 002 2h8a2 2 0 002-2l1-14" fill="#fff4ef" stroke="#ff6b21" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9 3h6a1 1 0 011 1v2H8V4a1 1 0 011-1z" fill="#ffe0d0" stroke="#ff6b21" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10 10v6M14 10v6" stroke="#ffb899" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

// Print icon - printer
export function PrintIcon({ size = 18, className = "" }: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={size} height={size} className={className} fill="none">
      <rect x="6" y="14" width="12" height="7" rx="1" fill="#fff4ef" stroke="#ff6b21" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6 9h12a3 3 0 013 3v3a1 1 0 01-1 1H4a1 1 0 01-1-1v-3a3 3 0 013-3z" fill="#ffe0d0" stroke="#ff6b21" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6 9V3h12v6" stroke="#ff6b21" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Export/PDF icon - download arrow
export function ExportIcon({ size = 18, className = "" }: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={size} height={size} className={className} fill="none">
      <rect x="4" y="2" width="16" height="20" rx="3" fill="#fff4ef" stroke="#ff6b21" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 8v7" stroke="#ff6b21" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M9 12l3 3 3-3" stroke="#ff6b21" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8 18h8" stroke="#ffb899" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

// Word doc icon
export function WordIcon({ size = 18, className = "" }: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={size} height={size} className={className} fill="none">
      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6z" fill="#fff4ef" stroke="#ff6b21" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M14 2v6h6" stroke="#ff6b21" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8 15l1.5 4 1.5-3 1.5 3 1.5-4" stroke="#ff6b21" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Tag icon
export function TagIcon({ size = 14, className = "" }: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={size} height={size} className={className} fill="none">
      <path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z" fill="#ffe0d0" stroke="#ff6b21" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="7" cy="7" r="1.5" fill="#ff6b21" />
    </svg>
  );
}

// Plus icon - add
export function PlusIcon({ size = 16, className = "" }: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={size} height={size} className={className} fill="none">
      <circle cx="12" cy="12" r="9" fill="#ffe0d0" stroke="#ff6b21" strokeWidth="1.5" />
      <path d="M12 8v8M8 12h8" stroke="#ff6b21" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

// Lightning/bolt icon
export function BoltIcon({ size = 18, className = "" }: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={size} height={size} className={className} fill="none">
      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" fill="#ffe0d0" stroke="#ff6b21" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Warning icon  
export function WarningIcon({ size = 16, className = "" }: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={size} height={size} className={className} fill="none">
      <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" fill="#fff4ef" stroke="#ff6b21" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 9v4M12 17h.01" stroke="#ff6b21" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

// Close icon - X
export function CloseIcon({ size = 16, className = "" }: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={size} height={size} className={className} fill="none">
      <circle cx="12" cy="12" r="9" fill="#fff4ef" stroke="#ffb899" strokeWidth="1.5" />
      <path d="M15 9l-6 6M9 9l6 6" stroke="#ff6b21" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

// Clock icon - reminder/time
export function ClockIcon({ size = 14, className = "" }: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={size} height={size} className={className} fill="none">
      <circle cx="12" cy="12" r="9" fill="#fff4ef" stroke="#ff6b21" strokeWidth="1.5" />
      <path d="M12 7v5l3 3" stroke="#ff6b21" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Eye icon - show password
export function EyeIcon({ size = 18, className = "" }: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={size} height={size} className={className} fill="none">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z" fill="#fff4ef" stroke="#ff6b21" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="12" r="3" fill="#ffe0d0" stroke="#ff6b21" strokeWidth="1.5" />
    </svg>
  );
}

// Eye off icon - hide password
export function EyeOffIcon({ size = 18, className = "" }: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={size} height={size} className={className} fill="none">
      <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94" stroke="#ff6b21" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19" stroke="#ff6b21" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M14.12 14.12A3 3 0 119.88 9.88" fill="#fff4ef" stroke="#ff6b21" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M1 1l22 22" stroke="#ff6b21" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

// Check icon - success toast
export function CheckIcon({ size = 16, className = "" }: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={size} height={size} className={className} fill="none">
      <circle cx="12" cy="12" r="9" fill="#ffe0d0" stroke="#ff6b21" strokeWidth="1.5" />
      <path d="M8 12l3 3 5-5" stroke="#ff6b21" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Info icon
export function InfoIcon({ size = 16, className = "" }: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={size} height={size} className={className} fill="none">
      <circle cx="12" cy="12" r="9" fill="#fff4ef" stroke="#ff6b21" strokeWidth="1.5" />
      <path d="M12 16v-4M12 8h.01" stroke="#ff6b21" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

// Error/X icon
export function ErrorIcon({ size = 16, className = "" }: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={size} height={size} className={className} fill="none">
      <circle cx="12" cy="12" r="9" fill="#fff4ef" stroke="#ff6b21" strokeWidth="1.5" />
      <path d="M15 9l-6 6M9 9l6 6" stroke="#ff6b21" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

// Logout icon
export function LogoutIcon({ size = 14, className = "" }: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={size} height={size} className={className} fill="none">
      <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" stroke="#ff6b21" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16 17l5-5-5-5M21 12H9" stroke="#ff6b21" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Ruler icon - average length
export function RulerIcon({ size = 18, className = "" }: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={size} height={size} className={className} fill="none">
      <rect x="3" y="9" width="18" height="6" rx="1.5" fill="#fff4ef" stroke="#ff6b21" strokeWidth="1.5" transform="rotate(-45 12 12)" />
      <path d="M7.5 13.5l1-1M10 11l1.5-1.5M12.5 8.5l1-1M15 6l1.5-1.5" stroke="#ffb899" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

// Text/characters icon - total chars
export function TextIcon({ size = 18, className = "" }: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={size} height={size} className={className} fill="none">
      <rect x="3" y="3" width="18" height="18" rx="3" fill="#fff4ef" stroke="#ff6b21" strokeWidth="1.5" />
      <path d="M7 8h10M12 8v9" stroke="#ff6b21" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M9.5 8V7M14.5 8V7" stroke="#ffb899" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}
