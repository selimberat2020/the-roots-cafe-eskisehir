import { brand } from '../../config/cafeConfig'

export default function CircularBadge({ size = 80, onClick }) {
  const id = 'badge-arc'
  return (
    <button
      onClick={onClick}
      aria-label="The Roots Cafe - başa dön"
      className="shrink-0 rounded-full badge-arc-wrap"
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 200 200" width={size} height={size}>
        <defs>
          <path id={id} d="M 100,16 A 84,84 0 1,1 99.99,16" fill="none" />
        </defs>
        <circle cx="100" cy="100" r="98" fill="#C83E2B" stroke="#2E543D" strokeWidth="2" />
        <circle cx="100" cy="100" r="84" fill="none" stroke="#F4EFE6" strokeWidth="1" opacity="0.55" />
        <circle cx="100" cy="100" r="58" fill="none" stroke="#F4EFE6" strokeWidth="0.75" opacity="0.3" />

        <g className="badge-arc-group">
          <text fill="#F4EFE6" fontSize="11.5" fontFamily="'Bricolage Grotesque', sans-serif" letterSpacing="2.2" fontWeight="700">
            <textPath href={`#${id}`} startOffset="1%">
              • {brand.circularBadgeTopText} • {brand.circularBadgeBottomText}
            </textPath>
          </text>
        </g>

        {/* coffee-leaf / root "R" monogram */}
        <g transform="translate(100,100)" stroke="#F4EFE6" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-8,20 L-8,-18 C-8,-24 -2,-26 4,-24 C12,-21 12,-10 4,-7 C-2,-5 -8,-6 -8,-6" />
          <path d="M-2,-6 L10,20" />
          <path d="M-8,-18 C-2,-24 6,-26 10,-20" opacity="0.7" />
        </g>
      </svg>
    </button>
  )
}
