import type { PointerEvent } from 'react'
import { Link } from '@tanstack/react-router'
import { verticalCards, type VerticalSlug } from '../data/verticalCards'
import './Verticals.css'

function VerticalCardArt({ id }: { id: VerticalSlug }) {
  switch (id) {
    case 'sde':
      return (
        <svg
          className="verticals-logo"
          viewBox="0 0 140 110"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Terminal / Editor window */}
          <rect
            x="14"
            y="14"
            width="112"
            height="82"
            rx="12"
            fill="#e9efe6"
            fillOpacity="0.65"
            stroke="#1f7a5c"
            strokeWidth="2"
          />
          <line x1="14" y1="34" x2="126" y2="34" stroke="#d8e2d6" strokeWidth="1.5" />
          <circle cx="28" cy="24" r="3" fill="#1f7a5c" />
          <circle cx="38" cy="24" r="3" fill="#0f766e" opacity="0.65" />
          <circle cx="48" cy="24" r="3" fill="#3aa979" opacity="0.55" />
          {/* Code brackets </> */}
          <path
            d="M52 52L38 64L52 76"
            stroke="#1f7a5c"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M88 52L102 64L88 76"
            stroke="#1f7a5c"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M76 48L64 80"
            stroke="#0f766e"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      )
    case 'esp':
      return (
        <svg
          className="verticals-logo"
          viewBox="0 0 140 110"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Planet & orbital sustainability ring */}
          <ellipse
            cx="70"
            cy="58"
            rx="46"
            ry="18"
            transform="rotate(-18 70 58)"
            stroke="#0f766e"
            strokeWidth="1.8"
            strokeDasharray="5 5"
            className="verticals-trace"
          />
          <circle
            cx="70"
            cy="56"
            r="30"
            fill="#e9efe6"
            fillOpacity="0.75"
            stroke="#1f7a5c"
            strokeWidth="2.2"
          />
          {/* Globe meridians */}
          <ellipse
            cx="70"
            cy="56"
            rx="14"
            ry="30"
            stroke="#0f766e"
            strokeWidth="1.4"
            opacity="0.45"
          />
          <line
            x1="40"
            y1="56"
            x2="100"
            y2="56"
            stroke="#0f766e"
            strokeWidth="1.4"
            opacity="0.45"
          />
          {/* Leaf emblem sprouting over planet */}
          <path
            d="M70 72V50M70 54C70 40 82 32 94 34C94 46 84 56 70 54ZM70 60C70 48 58 40 48 42C48 53 57 61 70 60Z"
            fill="#1f7a5c"
            fillOpacity="0.22"
            stroke="#1f7a5c"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )
    case 'ai-ml':
      return (
        <svg
          className="verticals-logo"
          viewBox="0 0 140 110"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Neural network connections */}
          <g stroke="#0f766e" strokeWidth="1.5" opacity="0.55">
            <path d="M28 28L70 22M28 28L70 55M28 28L70 88" />
            <path d="M28 55L70 22M28 55L70 55M28 55L70 88" />
            <path d="M28 82L70 22M28 82L70 55M28 82L70 88" />
            <path d="M70 22L112 40M70 22L112 70" />
            <path d="M70 55L112 40M70 55L112 70" />
            <path d="M70 88L112 40M70 88L112 70" />
          </g>
          {/* Input layer */}
          <circle cx="28" cy="28" r="6" fill="#e9efe6" stroke="#1f7a5c" strokeWidth="2" />
          <circle cx="28" cy="55" r="6" fill="#e9efe6" stroke="#1f7a5c" strokeWidth="2" />
          <circle cx="28" cy="82" r="6" fill="#e9efe6" stroke="#1f7a5c" strokeWidth="2" />
          {/* Hidden layer */}
          <circle cx="70" cy="22" r="6.5" fill="#1f7a5c" fillOpacity="0.22" stroke="#1f7a5c" strokeWidth="2" />
          <circle cx="70" cy="55" r="8" fill="#1f7a5c" />
          <circle cx="70" cy="88" r="6.5" fill="#1f7a5c" fillOpacity="0.22" stroke="#1f7a5c" strokeWidth="2" />
          {/* Output layer */}
          <circle cx="112" cy="40" r="6.5" fill="#0f766e" />
          <circle cx="112" cy="70" r="6.5" fill="#0f766e" />
        </svg>
      )
    case 'creatives':
      return (
        <svg
          className="verticals-logo"
          viewBox="0 0 140 110"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Organic layered shapes */}
          <circle cx="52" cy="60" r="24" fill="#e9efe6" />
          <circle cx="92" cy="46" r="18" fill="#1f7a5c" fillOpacity="0.18" />
          {/* Bezier handle line */}
          <line
            x1="28"
            y1="30"
            x2="112"
            y2="30"
            stroke="#0f766e"
            strokeWidth="1.6"
            strokeDasharray="4 4"
          />
          <circle cx="28" cy="30" r="3.5" fill="#0f766e" />
          <circle cx="112" cy="30" r="3.5" fill="#0f766e" />
          {/* Vector pen nib + Bezier curve */}
          <path
            d="M26 78C46 78 50 30 70 30C90 30 94 78 114 78"
            stroke="#1f7a5c"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            d="M70 46L84 74L70 86L56 74L70 46Z"
            fill="#faf7f0"
            stroke="#1f7a5c"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <line x1="70" y1="46" x2="70" y2="66" stroke="#1f7a5c" strokeWidth="2" />
          <circle cx="70" cy="67" r="2.8" fill="#1f7a5c" />
          {/* Anchor points */}
          <rect x="66.5" y="26.5" width="7" height="7" rx="1.5" fill="#ffffff" stroke="#1f7a5c" strokeWidth="2" />
          <rect x="22.5" y="74.5" width="7" height="7" rx="1.5" fill="#ffffff" stroke="#1f7a5c" strokeWidth="2" />
          <rect x="110.5" y="74.5" width="7" height="7" rx="1.5" fill="#ffffff" stroke="#1f7a5c" strokeWidth="2" />
        </svg>
      )
  }
}

export default function Verticals({ id = 'verticals' }: { id?: string }) {
  const handlePointerMove = (e: PointerEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--x', `${e.clientX - rect.left}px`)
    e.currentTarget.style.setProperty('--y', `${e.clientY - rect.top}px`)
  }

  return (
    <section
      id={id}
      className="verticals-section relative w-full scroll-mt-20 py-10 sm:py-14"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-6 text-center">
          <h2 className="text-3xl font-extrabold text-foreground sm:text-4xl">
            Four verticals, one mission
          </h2>
        </div>

        <div className="verticals-rail">
          {verticalCards.map((card) => (
            <Link
              key={card.id}
              to={card.to}
              onPointerMove={handlePointerMove}
              className="verticals-card"
            >
              <div className="verticals-art" aria-hidden="true">
                <div className="verticals-spot" />
                <VerticalCardArt id={card.id} />
              </div>

              <h3 className="verticals-card-title">{card.title}</h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
