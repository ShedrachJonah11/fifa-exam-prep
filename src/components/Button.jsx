export default function Button({ children, className = '', variant = 'primary', ...rest }) {
  const base = 'btn '
  const map = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    outline: 'btn-outline',
    danger: 'bg-gradient-to-r from-red-600 to-red-700 text-white hover:from-red-700 hover:to-red-800 shadow-md hover:shadow-lg focus:ring-red-500'
  }
  const styles = base + (map[variant] || map.primary)
  return (
    <button className={`${styles} ${className}`} {...rest}>
      {children}
    </button>
  )
}

