import { Link } from 'react-router-dom'
import { IconArrow } from './Icons'

// Polymorphic button: renders <Link> (to), <a> (href) or <button>.
export default function Button({
  children,
  to,
  href,
  variant = 'primary',
  withArrow = false,
  className = '',
  ...rest
}) {
  const cls = `${variant === 'ghost' ? 'btn-ghost' : 'btn-primary'} group ${className}`
  const inner = (
    <>
      {children}
      {withArrow && (
        <IconArrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      )}
    </>
  )

  if (to) return <Link to={to} className={cls} {...rest}>{inner}</Link>
  if (href) return <a href={href} className={cls} {...rest}>{inner}</a>
  return <button className={cls} {...rest}>{inner}</button>
}
