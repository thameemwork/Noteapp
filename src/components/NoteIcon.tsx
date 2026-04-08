export default function NoteIcon({ size = 24, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={className}
    >
      {/* Notebook body */}
      <rect x="12" y="6" width="40" height="52" rx="4" ry="4" fill="#fff4ef" stroke="#ff6b21" strokeWidth="2" />
      {/* Spine binding */}
      <rect x="12" y="6" width="8" height="52" rx="2" ry="2" fill="#ffe0d0" stroke="#ff6b21" strokeWidth="2" />
      {/* Binding rings */}
      <circle cx="16" cy="16" r="2" fill="#fff" stroke="#ff6b21" strokeWidth="1.5" />
      <circle cx="16" cy="28" r="2" fill="#fff" stroke="#ff6b21" strokeWidth="1.5" />
      <circle cx="16" cy="40" r="2" fill="#fff" stroke="#ff6b21" strokeWidth="1.5" />
      {/* Text lines */}
      <path d="M25 20h20" stroke="#ffb899" strokeWidth="2" strokeLinecap="round" />
      <path d="M25 27h16" stroke="#ffb899" strokeWidth="2" strokeLinecap="round" />
      <path d="M25 34h18" stroke="#ffb899" strokeWidth="2" strokeLinecap="round" />
      <path d="M25 41h12" stroke="#ffb899" strokeWidth="2" strokeLinecap="round" />
      {/* Pen */}
      <rect x="42" y="10" width="4" height="30" rx="1.5" ry="1.5" fill="#ffe0d0" stroke="#ff6b21" strokeWidth="1.5" transform="rotate(15 44 25)" />
      <path d="M49.5 38l-2.5 6-1-5.2z" fill="#ff6b21" stroke="#ff6b21" strokeWidth="1" strokeLinejoin="round" />
      {/* Pen top */}
      <rect x="42" y="8" width="4" height="5" rx="1" ry="1" fill="#ff6b21" stroke="#ff6b21" strokeWidth="1" transform="rotate(15 44 10.5)" />
      {/* Bookmark ribbon */}
      <path d="M35 6v14l3-3 3 3V6" fill="#ff6b21" opacity="0.7" />
    </svg>
  );
}
