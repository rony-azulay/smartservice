import { ChevronDown } from 'lucide-react'
import { useId } from 'react'
import styles from './FormField.module.css'

/*
  type:    'text', 'email', 'password', 'date', 'time', 'select' or 'textarea'
  options: [{ value, label }], for 'select' only
  onChange(value)
  Other props (value, disabled, max...) go to the control itself.
  required is announced by screen readers only, never marked on screen.
*/
export default function FormField({
  label,
  type = 'text',
  options = [],
  required = true,
  error,
  onChange,
  ...rest
}) {
  const id = useId()
  const errorId = `${id}-error`
  const controlProps = {
    ...rest,
    id,
    className: styles.control,
    'aria-required': required,
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? errorId : undefined,
    onChange: (event) => onChange(event.target.value),
  }

  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>

      {type === 'select' && (
        <div className={styles.selectWrapper}>
          <select {...controlProps}>
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <ChevronDown aria-hidden="true" />
        </div>
      )}
      {type === 'textarea' && <textarea rows={3} {...controlProps} />}
      {['text', 'email', 'password', 'date', 'time'].includes(type) && <input type={type} {...controlProps} />}

      {error && (
        <p id={errorId} className={styles.error}>
          {error}
        </p>
      )}
    </div>
  )
}
