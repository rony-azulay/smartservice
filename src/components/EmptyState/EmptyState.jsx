import Button from '../Button/Button.jsx'
import styles from './EmptyState.module.css'

/* action: { label, to, icon }, the button below the text */
export default function EmptyState({ icon: Icon, title, text, action }) {
  return (
    <section className={styles.empty}>
      <span className={styles.circle}>
        <Icon aria-hidden="true" />
      </span>
      <div>
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.text}>{text}</p>
      </div>
      <Button to={action.to} icon={action.icon}>
        {action.label}
      </Button>
    </section>
  )
}
