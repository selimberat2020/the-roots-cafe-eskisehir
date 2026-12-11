const VARIANT_STYLES = {
  dark: {
    pill: 'bg-[#F4ECE1] text-[#1E1611]',
    circle: 'border border-[#F4EFE6]/40 text-[#F4EFE6] group-hover:bg-[#F4ECE1] group-hover:text-[#1E1611]',
  },
  light: {
    pill: 'bg-white text-[#1E1611]',
    circle: 'bg-[#2B1D14] text-[#F4EFE6] group-hover:bg-[#1A110C]',
  },
  quiz: {
    pill: 'bg-white text-[#1E1611]',
    circle: 'bg-[#F6C324] text-[#1E1611] group-hover:brightness-95',
  },
}

export default function PairedButton({
  label,
  href,
  external = false,
  variant = 'dark',
  onClick,
  className = '',
}) {
  const styles = VARIANT_STYLES[variant] || VARIANT_STYLES.dark
  const Tag = href ? 'a' : 'button'

  return (
    <Tag
      href={href}
      onClick={onClick}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className={`group inline-flex items-center gap-2 select-none ${className}`}
    >
      <span
        className={`rounded-full px-6 py-3 text-sm font-medium font-editorial transition-colors duration-300 ${styles.pill}`}
      >
        {label}
      </span>
      <span
        className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 transition-[color,background-color,border-color,transform] duration-300 group-hover:scale-110 ${styles.circle}`}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          className="transition-transform duration-300 group-hover:translate-x-0.5"
        >
          <path
            d="M1 8H15M15 8L9 2M15 8L9 14"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </Tag>
  )
}
