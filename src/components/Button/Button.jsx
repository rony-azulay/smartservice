import { Link } from 'react-router-dom'
import styles from './Button.module.css'

/* Renders a link when `to` is given, otherwise a regular button. */
export default function Button({
  variant = 'primary',
  icon: Icon,
  to,
  type = 'button',
  children,
  ...rest
}) {
  const className = `${styles.button} ${styles[variant]}`
  const content = (
    <>
      {Icon && <Icon aria-hidden="true" />}
      {children}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={className} {...rest}>
        {content}
      </Link>
    )
  }
  return (
    <button type={type} className={className} {...rest}>
      {content}
    </button>
  )
}
