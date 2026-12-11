/** The EM Architecture logo: roof planes of the pavilion with the name set in Cormorant Garamond. */
export default function Logo({ className }: { className?: string }) {
  const type = { fontFamily: 'var(--font-cormorant), serif', fontWeight: 400 } as const;
  return (
    <svg viewBox="95 172 656 182" className={className} fill="currentColor" aria-hidden="true" focusable="false">
      <rect x="330" y="189" width="76" height="27" />
      <rect x="141" y="216" width="570.3" height="2.5" />
      <rect x="244" y="224" width="203" height="40" />
      <rect x="330" y="181" width="171" height="2.5" />
      <rect x="197" y="275" width="364" height="2.5" />
      <rect x="101" y="264" width="460" height="2.5" />
      <text x="616.87 672" y="290" fontSize="68" style={type}>
        EM
      </text>
      <text x="156 208.86 260.47 312.64 367.95 404.9 454.83 500.6 552.77 602.7 655.39 707" y="344" fontSize="43" style={type}>
        ARCHITECTURE
      </text>
    </svg>
  );
}
