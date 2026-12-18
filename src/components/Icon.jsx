const paths = {
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4" /></>,
  moon: <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />,
  agent: <><rect x="3" y="4" width="18" height="12" rx="3" /><path d="M8 16v4l4-4" /><circle cx="8.5" cy="10" r="1" /><circle cx="12" cy="10" r="1" /><circle cx="15.5" cy="10" r="1" /></>,
  refresh: <><path d="M20 12a8 8 0 0 1-14 5.3M4 12a8 8 0 0 1 14-5.3" /><path d="M18 3v4h-4M6 21v-4h4" /></>,
  code: <path d="M9 8l-4 4 4 4M15 8l4 4-4 4M13 6l-2 12" />,
  chart: <path d="M4 20V11M10 20V4M16 20v-6M2 20.5h20" />,
  integrations: <><circle cx="5.5" cy="12" r="2.5" /><circle cx="18.5" cy="6" r="2.5" /><circle cx="18.5" cy="18" r="2.5" /><path d="M8 11l8-4M8 13l8 4" /></>,
  panel: <><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M9 4v16M13 9h5M13 13h5" /></>,
  check: <><rect x="4" y="3" width="16" height="18" rx="3" /><path d="M8.5 12l2.5 2.5 4.5-5" /></>,
  plus: <path d="M12 6v12M6 12h12" />,
  minus: <path d="M6 12h12" />,
};

export default function Icon({ name, size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}
