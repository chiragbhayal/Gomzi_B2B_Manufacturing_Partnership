export default function Icon({ name, size = 22 }) {
  const props = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '2.1',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
  };

  switch (name) {
    case 'protein':
    case 'stock':
    case 'dispatch':
    case 'bulk':
      return (
        <svg {...props}>
          <path d="M21 8l-9-5-9 5v8l9 5 9-5V8z" />
          <path d="M3 8l9 5 9-5" />
          <path d="M12 13v8" />
        </svg>
      );
    case 'performance':
    case 'network':
      return (
        <svg {...props}>
          <path d="M6 7v10" />
          <path d="M18 7v10" />
          <path d="M3 9v6" />
          <path d="M21 9v6" />
          <path d="M6 12h12" />
        </svg>
      );
    case 'daily-health':
    case 'quality':
    case 'papers':
      return (
        <svg {...props}>
          <path d="M12 3l7 3v6c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6l7-3z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );
    case 'peanut-butter':
    case 'bar':
    case 'samples':
      return (
        <svg {...props}>
          <path d="M8 2h8" />
          <path d="M7 6h10l-1 14a2 2 0 01-2 2h-4a2 2 0 01-2-2L7 6z" />
          <path d="M9 11h6" />
        </svg>
      );
    case 'custom-formulas':
    case 'tech-support':
      return (
        <svg {...props}>
          <path d="M21 15a2 2 0 01-2 2H8l-5 4V5a2 2 0 012-2h14a2 2 0 012 2v10z" />
          <path d="M8 9h8" />
          <path d="M8 13h5" />
        </svg>
      );
    case 'brand-support':
    case 'formulation':
    case 'onboarding':
    case 'training':
      return (
        <svg {...props}>
          <path d="M4 19.5A2.5 2.5 0 016.5 17H20" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" />
          <path d="M9 7h7" />
          <path d="M9 11h5" />
        </svg>
      );
    case 'infra':
    case 'centre':
    case 'white-label':
    case 'setup':
      return (
        <svg {...props}>
          <path d="M3 10l9-7 9 7v10a1 1 0 01-1 1H4a1 1 0 01-1-1V10z" />
          <path d="M9 21V12h6v9" />
        </svg>
      );
    case 'team':
    case 'support':
      return (
        <svg {...props}>
          <circle cx="9" cy="8" r="3" />
          <path d="M3 19a6 6 0 0112 0" />
          <circle cx="17" cy="9" r="2.2" />
          <path d="M16.5 14a4.5 4.5 0 014.5 4.5" />
        </svg>
      );
    case 'dealership':
      return (
        <svg {...props}>
          <path d="M21 10c0 7-9 12-9 12s-9-5-9-12a9 9 0 0118 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      );
    case 'marketing':
      return (
        <svg {...props}>
          <path d="M3 11v2a1 1 0 001 1h3l8 4V6L7 10H4a1 1 0 00-1 1z" />
          <path d="M19 8a5 5 0 010 8" />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );
  }
}
