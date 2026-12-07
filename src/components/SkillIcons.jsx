export function SkillIcon({ name, className = 'h-4 w-4' }) {
  switch (name) {
    case 'PHP 8.4':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <ellipse cx="12" cy="12" rx="10" ry="6" />
          <path d="M7.5 14V10h1.75a1.25 1.25 0 0 1 0 2.5H7.5" />
          <path d="M12 9v5" />
          <path d="M12 11.2h1.5a1 1 0 0 1 1 1V14" />
          <path d="M16.5 14V10h1.75a1.25 1.25 0 0 1 0 2.5H16.5" />
        </svg>
      )
    case 'Laravel 11 & 13':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3.5 6.5 8 4l4.5 2.5v5L8 14l-4.5-2.5z" />
          <path d="M8 14v5l4.5 2.5 4.5-2.5v-5" />
          <path d="m12.5 11.5 4.5-2.5 3.5 2v4l-3.5 2" />
          <path d="M8 9 3.5 6.5" />
          <path d="M8 9l4.5-2.5" />
        </svg>
      )
    case 'Filament':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 19 18 5" />
          <path d="M6 12.5 12.5 5" />
          <path d="M11.5 19 18 11.5" />
          <circle cx="6" cy="19" r="1.25" fill="currentColor" />
          <circle cx="18" cy="5" r="1.25" fill="currentColor" />
        </svg>
      )
    case 'MariaDB':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <ellipse cx="12" cy="5.5" rx="8" ry="2.75" />
          <path d="M4 5.5v13c0 1.52 3.58 2.75 8 2.75s8-1.23 8-2.75v-13" />
          <path d="M4 12c0 1.52 3.58 2.75 8 2.75s8-1.23 8-2.75" />
          <path d="M9.5 17.2v-2.4l2.5 1.7 2.5-1.7v2.4" />
        </svg>
      )
    case 'MySQL':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <ellipse cx="12" cy="6" rx="7.5" ry="2.5" />
          <path d="M4.5 6v6c0 1.38 3.36 2.5 7.5 2.5s7.5-1.12 7.5-2.5V6" />
          <path d="M4.5 12v6c0 1.38 3.36 2.5 7.5 2.5s7.5-1.12 7.5-2.5v-6" />
        </svg>
      )
    case 'RESTful APIs':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M8 7 4 12l4 5" />
          <path d="m16 7 4 5-4 5" />
          <path d="m13.5 6-3 12" />
        </svg>
      )
    case 'Eloquent ORM':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="4" width="7" height="6" rx="1.5" />
          <rect x="14" y="4" width="7" height="6" rx="1.5" />
          <rect x="8.5" y="14" width="7" height="6" rx="1.5" />
          <path d="M6.5 10v1.5A1.5 1.5 0 0 0 8 13h8a1.5 1.5 0 0 0 1.5-1.5V10" />
          <path d="M12 13v1" />
        </svg>
      )
    case 'Firebase':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5.5 17.5 8 4.5l4 6.5 3.5-4.5 3 11L12 21z" />
          <path d="m5.5 17.5 6.5-6.5" />
        </svg>
      )
    case 'React':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="1.75" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.75" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.75" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.75" transform="rotate(120 12 12)" />
        </svg>
      )
    case 'JavaScript (ES6+)':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M10.5 10v4.5a1.75 1.75 0 0 1-3.25.9" />
          <path d="M16.5 10.75a1.5 1.5 0 0 0-2.5.25c-.4.75.1 1.5 1.15 1.85 1.1.35 1.6 1.15 1.15 2a1.65 1.65 0 0 1-2.8.35" />
        </svg>
      )
    case 'Tailwind CSS':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M7.5 10.5C8.5 7.5 10.5 6.5 13 6.5c3.5 0 4 2.5 5.75 2.75 1.15.15 2.15-.35 2.75-1.25-1 3-3 4-5.5 4-3.5 0-4-2.5-5.75-2.75-1.15-.15-2.15.35-2.75 1.25z" />
          <path d="M2.5 16.5C3.5 13.5 5.5 12.5 8 12.5c3.5 0 4 2.5 5.75 2.75 1.15.15 2.15-.35 2.75-1.25-1 3-3 4-5.5 4-3.5 0-4-2.5-5.75-2.75-1.15-.15-2.15.35-2.75 1.25z" />
        </svg>
      )
    case 'Alpine.js':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m3 17 5.5-7.5L13 15l3-4 5 6H3z" />
        </svg>
      )
    case 'HTML5':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 3.5h16l-1.5 15L12 20.5l-6.5-2L4 3.5z" />
          <path d="M15.5 7.5h-7l.35 3.75h6.3l-.45 4.5L12 16.6l-2.7-.85-.15-1.75" />
        </svg>
      )
    case 'CSS3':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 3.5h16l-1.5 15L12 20.5l-6.5-2L4 3.5z" />
          <path d="M8 7.5h8l-.45 4.25H9.5" />
          <path d="M15.55 11.75 15.1 15.75 12 16.6l-3.1-.85-.2-1.75" />
        </svg>
      )
    case 'Chargily Pay v2 (Edahabia)':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
          <path d="M2.5 9.5h19" />
          <path d="m13 12-2 2.75h2.5L11.5 17.5" />
        </svg>
      )
    case 'Google Pay':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M19.5 12.2c0-.5-.05-1-.14-1.45H12v2.85h4.25a3.7 3.7 0 0 1-1.58 2.4v2h2.55c1.5-1.38 2.28-3.42 2.28-5.8z" />
          <path d="M12 19.75c2.15 0 3.95-.7 5.25-1.9l-2.55-2a4.65 4.65 0 0 1-7-2.45H5.05v2.05A7.95 7.95 0 0 0 12 19.75z" />
          <path d="M7.7 13.4a4.7 4.7 0 0 1 0-2.8V8.55H5.05a7.95 7.95 0 0 0 0 6.9z" />
          <path d="M12 7.25c1.18 0 2.22.4 3.05 1.2l2.28-2.28A7.7 7.7 0 0 0 12 4.25a7.95 7.95 0 0 0-6.95 4.3l2.65 2.05a4.65 4.65 0 0 1 4.3-3.35z" />
        </svg>
      )
    case 'Apple Pay':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M15.5 3.5c-.9.1-2 .7-2.6 1.5-.55.7-.95 1.7-.8 2.7 1 .1 2.05-.5 2.65-1.3.55-.7.9-1.7.75-2.9z" />
          <path d="M18.8 17.5c-.7 1.1-1.45 2.2-2.6 2.25-1.15.05-1.5-.7-2.8-.7s-1.7.65-2.8.7c-1.15.05-2-1.15-2.75-2.25-1.5-2.2-2.6-6.2-1.1-8.85.75-1.3 2.1-2.15 3.55-2.15 1.1 0 2.15.75 2.8.75.65 0 1.9-.95 3.2-.8.55.05 2.1.25 3.1 1.7-.1.05-1.85 1.1-1.85 3.25 0 2.6 2.25 3.45 2.3 3.5-.05.1-.35 1.25-1.05 2.6z" />
        </svg>
      )
    case 'Clerk':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" />
          <circle cx="12" cy="10" r="2.25" />
          <path d="M8.5 16.75a4.5 4.5 0 0 1 7 0" />
        </svg>
      )
    case 'DomPDF':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
          <polyline points="14 3 14 8 19 8" />
          <path d="M8.5 13h7" />
          <path d="M8.5 16.5h4.5" />
        </svg>
      )
    case 'Resend':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m22 4-10 9" />
          <path d="M22 4 15 20l-4-7-7-4z" />
        </svg>
      )
    case 'Git/GitHub':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="6" cy="6" r="2.25" />
          <circle cx="18" cy="8" r="2.25" />
          <circle cx="6" cy="18" r="2.25" />
          <path d="M6 8.25v7.5" />
          <path d="M18 10.25A6 6 0 0 1 12 16H8.25" />
        </svg>
      )
    case 'cPanel':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="4" width="18" height="6.5" rx="1.5" />
          <rect x="3" y="13.5" width="18" height="6.5" rx="1.5" />
          <circle cx="7" cy="7.25" r="0.85" fill="currentColor" />
          <circle cx="7" cy="16.75" r="0.85" fill="currentColor" />
          <path d="M11 7.25h6" />
          <path d="M11 16.75h6" />
        </svg>
      )
    default:
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      )
  }
}
