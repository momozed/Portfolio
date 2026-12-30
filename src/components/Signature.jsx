import { useState } from 'react'
import './Signature.css'

export default function Signature() {
  const [replayKey, setReplayKey] = useState(0)
  const maskId = `mz-reveal-${replayKey}`

  return (
    <button
      type="button"
      className="signature-btn"
      onClick={() => setReplayKey((k) => k + 1)}
      aria-label="Signature manuscrite MZ — cliquer pour rejouer"
      title="Cliquer pour rejouer la signature"
    >
      <svg
        key={replayKey}
        className="signature-mz"
        viewBox="45 135 940 405"
        aria-hidden="true"
      >
        <defs>
          <filter id={`${maskId}-clean`} colorInterpolationFilters="sRGB">
            <feComponentTransfer>
              <feFuncR type="linear" slope="1.14" intercept="-0.06" />
              <feFuncG type="linear" slope="1.14" intercept="-0.06" />
              <feFuncB type="linear" slope="1.14" intercept="-0.06" />
            </feComponentTransfer>
          </filter>

          <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="1024" height="682">
            <rect x="0" y="0" width="1024" height="682" fill="#000" />
            {/* 1. M élancé */}
            <path
              className="mz-mask-trait mz-m"
              pathLength="1"
              d="M 212 414 L 385 168 L 398 338 L 602 158 C 540 245, 480 355, 498 432"
            />
            {/* 2. Z dynamique */}
            <path
              className="mz-mask-trait mz-z"
              pathLength="1"
              d="M 558 292 C 600 250, 740 248, 818 250 L 410 515 C 550 432, 745 398, 858 446"
            />
            {/* 3. Grande courbe traversante */}
            <path
              className="mz-mask-trait mz-swoosh"
              pathLength="1"
              d="M 262 290 C 145 312, 48 372, 66 422 C 95 470, 320 400, 490 368 C 680 335, 865 322, 978 326"
            />
            {/* 4. Arc supérieur au-dessus du Z */}
            <path
              className="mz-mask-trait mz-arc"
              pathLength="1"
              d="M 582 224 C 690 175, 845 150, 898 192 C 920 212, 888 252, 854 278"
            />
            {/* Finition : révèle 100 % des pointes fines */}
            <rect className="mz-mask-final" x="0" y="0" width="1024" height="682" fill="#fff" />
          </mask>
        </defs>

        <image
          href="logos/signature-mz.jpg"
          x="0"
          y="0"
          width="1024"
          height="682"
          mask={`url(#${maskId})`}
          filter={`url(#${maskId}-clean)`}
          preserveAspectRatio="xMidYMid meet"
        />
      </svg>
    </button>
  )
}
