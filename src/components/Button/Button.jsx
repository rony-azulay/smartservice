import { Link } from 'react-router-dom'
import styles from './Button.module.css'

/*
  Renders a link when `to` is given, otherwise a regular button.
  Buttons are full width on mobile; fullWidth keeps that on desktop too.
*/
export default function Button({
  variant = 'primary',
  icon: Icon,
  to,
  type = 'button',
  fullWidth = false,
  children,
  ...rest
}) {
  const className = `${styles.button} ${styles[variant]} ${fullWidth ? '' : styles.fitOnDesktop}`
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
