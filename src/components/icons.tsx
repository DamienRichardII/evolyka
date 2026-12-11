import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const base = (p: P): P => ({
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  focusable: false,
  ...p,
});

export const InstagramIcon = (p: P) => (
  <svg {...base(p)}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" strokeWidth={2} />
    <circle cx="12" cy="12" r="4" strokeWidth={2} />
    <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
  </svg>
);
export const TikTokIcon = (p: P) => (
  <svg {...base(p)} fill="currentColor" stroke="none">
    <path d="M16.6 3c.3 2.3 1.7 3.9 4 4.1v3.1c-1.5.1-2.9-.4-4-1.2v6.2c0 3.4-2.4 5.5-5.4 5.5-3 0-5.3-2.3-5.3-5.1 0-3.2 2.7-5.5 5.9-5v3.2c-1.6-.4-2.7.6-2.7 1.9 0 1.1.9 2 2 2 1.2 0 2.1-.8 2.1-2.4V3h3.4Z" />
  </svg>
);
export const SearchIcon = (p: P) => (
  <svg {...base(p)} strokeWidth={1.9}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m16 16 4.5 4.5" />
  </svg>
);
export const UserIcon = (p: P) => (
  <svg {...base(p)} strokeWidth={1.9}>
    <circle cx="12" cy="8.5" r="4" />
    <path d="M4.5 20c.8-3.6 3.8-5.5 7.5-5.5s6.7 1.9 7.5 5.5" />
  </svg>
);
export const BagIcon = (p: P) => (
  <svg {...base(p)} strokeWidth={1.9}>
    <path d="M5 8h14l-1 12H6L5 8Z" />
    <path d="M9 8V6.5A3 3 0 0 1 12 3.5a3 3 0 0 1 3 3V8" />
  </svg>
);
export const CartIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M3 4h2.2l2.1 10.2a1.5 1.5 0 0 0 1.5 1.2h8.2a1.5 1.5 0 0 0 1.5-1.1L20 8H6.3" />
    <circle cx="9.5" cy="19" r="1.2" />
    <circle cx="17" cy="19" r="1.2" />
    <path d="M11 11.5h5" />
  </svg>
);
export const HeartIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20Z" />
  </svg>
);
export const SunIcon = (p: P) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
  </svg>
);
export const MoonIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
  </svg>
);
export const ArrowRightIcon = (p: P) => (
  <svg {...base(p)} strokeWidth={1.8}>
    <path d="M4 12h15M13.5 6.5 19 12l-5.5 5.5" />
  </svg>
);
export const ChevronDownIcon = (p: P) => (
  <svg {...base(p)} strokeWidth={2}>
    <path d="m6 9.5 6 6 6-6" />
  </svg>
);
export const CloseIcon = (p: P) => (
  <svg {...base(p)} strokeWidth={1.8}>
    <path d="M5.5 5.5l13 13M18.5 5.5l-13 13" />
  </svg>
);
export const MenuIcon = (p: P) => (
  <svg {...base(p)} strokeWidth={1.8}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);
export const PlusIcon = (p: P) => (
  <svg {...base(p)} strokeWidth={1.8}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);
export const MinusIcon = (p: P) => (
  <svg {...base(p)} strokeWidth={1.8}>
    <path d="M5 12h14" />
  </svg>
);
export const TrashIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l.8 12.5h9.4L17.5 7M10 11v5M14 11v5" />
  </svg>
);
export const CheckIcon = (p: P) => (
  <svg {...base(p)} strokeWidth={2}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);
export const TruckIcon = (p: P) => (
  <svg {...base(p)} strokeWidth={1.5}>
    <path d="M2.5 6.5h11v9h-11zM13.5 9.5h4l3 3v3h-7" />
    <circle cx="7" cy="17.5" r="1.8" />
    <circle cx="17" cy="17.5" r="1.8" />
    <path d="M5 9h5" />
  </svg>
);
export const CardIcon = (p: P) => (
  <svg {...base(p)} strokeWidth={1.5}>
    <rect x="2.5" y="5.5" width="19" height="13" rx="2.5" />
    <path d="M2.5 9.5h19M6 15h4" />
  </svg>
);
export const BoxIcon = (p: P) => (
  <svg {...base(p)} strokeWidth={1.5}>
    <path d="M12 3 4 7v10l8 4 8-4V7l-8-4Z" />
    <path d="m4 7 8 4 8-4M12 11v10M8 5l8 4" />
  </svg>
);
export const CommunityIcon = (p: P) => (
  <svg {...base(p)} strokeWidth={1.5}>
    <circle cx="12" cy="7.5" r="3" />
    <circle cx="5.5" cy="10" r="2.2" />
    <circle cx="18.5" cy="10" r="2.2" />
    <path d="M6.5 19c0-3 2.5-5 5.5-5s5.5 2 5.5 5M1.8 17c0-2 1.5-3.4 3.4-3.4M22.2 17c0-2-1.5-3.4-3.4-3.4" />
  </svg>
);
export const DumbbellIcon = (p: P) => (
  <svg {...base(p)} strokeWidth={1.5}>
    <path d="M6.5 7v10M3.5 9.5v5M17.5 7v10M20.5 9.5v5M6.5 12h11" />
  </svg>
);
export const DiamondIcon = (p: P) => (
  <svg {...base(p)} strokeWidth={1.5}>
    <path d="M6.5 4h11l4 5-9.5 11L2.5 9l4-5Z" />
    <path d="M2.5 9h19M9 4l-1.5 5L12 20l4.5-11L15 4M12 4v0" />
  </svg>
);

export const reassuranceIcons = { truck: TruckIcon, card: CardIcon, box: BoxIcon, community: CommunityIcon } as const;
export const valueIcons = { dumbbell: DumbbellIcon, heart: HeartIcon, diamond: DiamondIcon, community: CommunityIcon } as const;
