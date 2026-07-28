// Lightweight inline icon set (stroke-based, currentColor). No icon dependency.
const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  viewBox: '0 0 24 24',
  'aria-hidden': true,
}

export const IconScan = (p) => (
  <svg {...base} {...p}><path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2"/><path d="M4 12h16"/></svg>
)
export const IconLink = (p) => (
  <svg {...base} {...p}><path d="M9 15l6-6"/><path d="M11 6l.5-.5a4 4 0 0 1 5.6 5.6L16 12"/><path d="M13 18l-.5.5a4 4 0 0 1-5.6-5.6L8 12"/></svg>
)
export const IconChart = (p) => (
  <svg {...base} {...p}><path d="M4 4v15a1 1 0 0 0 1 1h15"/><path d="M8 16l3-4 3 2 4-6"/></svg>
)
export const IconShield = (p) => (
  <svg {...base} {...p}><path d="M12 3l7 3v5c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6l7-3z"/><path d="M9 12l2 2 4-4"/></svg>
)
export const IconCloud = (p) => (
  <svg {...base} {...p}><path d="M7 18a4 4 0 0 1-.5-7.97A5 5 0 0 1 16 9.5a3.5 3.5 0 0 1 .5 6.96"/><path d="M12 13v5m0 0l-2-2m2 2l2-2"/></svg>
)
export const IconGlobe = (p) => (
  <svg {...base} {...p}><circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4c2.5 2 2.5 14 0 16M12 4c-2.5 2-2.5 14 0 16"/></svg>
)
export const IconClock = (p) => (
  <svg {...base} {...p}><circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/></svg>
)
export const IconShare = (p) => (
  <svg {...base} {...p}><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.2 10.8l7.6-3.6M8.2 13.2l7.6 3.6"/></svg>
)
export const IconPhone = (p) => (
  <svg {...base} {...p}><rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M11 18h2"/></svg>
)
export const IconMapPin = (p) => (
  <svg {...base} {...p}><path d="M12 21s7-5.3 7-11a7 7 0 1 0-14 0c0 5.7 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>
)
export const IconCheckSimple = (p) => (
  <svg {...base} {...p}><path d="M5 13l4 4L19 7"/></svg>
)
export const IconWallet = (p) => (
  <svg {...base} {...p}><rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M3 9h18M16 13.5h2"/></svg>
)
export const IconHeart = (p) => (
  <svg {...base} {...p}><path d="M12 20s-7-4.4-7-9.5A3.5 3.5 0 0 1 12 8a3.5 3.5 0 0 1 7 2.5C19 15.6 12 20 12 20z"/></svg>
)
export const IconArrow = (p) => (
  <svg {...base} {...p}><path d="M5 12h14M13 6l6 6-6 6"/></svg>
)
export const IconPlus = (p) => (
  <svg {...base} {...p}><path d="M12 5v14M5 12h14"/></svg>
)
export const IconMail = (p) => (
  <svg {...base} {...p}><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M4 7l8 6 8-6"/></svg>
)
export const IconMenu = (p) => (
  <svg {...base} {...p}><path d="M4 7h16M4 12h16M4 17h16"/></svg>
)
export const IconClose = (p) => (
  <svg {...base} {...p}><path d="M6 6l12 12M18 6L6 18"/></svg>
)

