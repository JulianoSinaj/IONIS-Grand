export default function Monogram({ size = 38, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" stroke="#B8975A" strokeWidth="1.4" aria-hidden="true" className={className}>
      <circle cx="15" cy="15" r="9" /><circle cx="25" cy="15" r="9" /><circle cx="15" cy="25" r="9" /><circle cx="25" cy="25" r="9" />
    </svg>
  )
}
