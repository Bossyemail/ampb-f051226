'use client'

type Props = {
  label?: string
  className?: string
}

export default function RequestAvailabilityButton({ label = 'Request availability', className }: Props) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new CustomEvent('open-tc-intake'))}
      className={className}
    >
      {label}
    </button>
  )
}
