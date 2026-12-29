import { ChevronDown, Search } from 'lucide-react'
import styles from './RequestFilters.module.css'

/*
  values:  { search, subject, course, status }
  selects: [{ name, label, options: [{ value, label }] }]
  onChange(name, value)
*/
export default function RequestFilters({ values, selects, onChange }) {
  return (
    <search className={styles.filters}>
      <label className={styles.searchField}>
        <Search aria-hidden="true" />
        <input
          type="search"
          aria-label="חיפוש פניות"
          placeholder="חיפוש לפי נושא או מילות מפתח..."
          value={values.search}
          onChange={(event) => onChange('search', event.target.value)}
        />
      </label>

      <div className={styles.selects}>
        {selects.map(({ name, label, options }) => (
          <div key={name} className={styles.selectField}>
            <select
              aria-label={`סינון לפי ${label}`}
              value={values[name]}
              onChange={(event) => onChange(name, event.target.value)}
            >
              {/* Shown while closed; "הכל" clears the filter and returns to it */}
              <option value="" hidden>
                {label}
              </option>
              <option value="">הכל</option>
              {options.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <ChevronDown aria-hidden="true" />
          </div>
        ))}
      </div>
    </search>
  )
}
