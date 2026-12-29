import { useState } from 'react'

/*
  getError(name, value, values) returns an error message, or undefined if valid.
  Fields are checked in the order of initialValues.
*/
export function useForm(initialValues, getError) {
  const [values, setValues] = useState(initialValues)
  // Fields whose error is shown: set on submit, removed when the field is edited
  const [checked, setChecked] = useState([])

  const fieldProps = (name) => ({
    name,
    value: values[name],
    onChange: (value) => {
      setValues((current) => ({ ...current, [name]: value }))
      setChecked((current) => current.filter((item) => item !== name))
    },
    error: checked.includes(name) ? getError(name, values[name], values) : undefined,
  })

  const handleSubmit = (onValid) => (event) => {
    event.preventDefault()
    const invalid = Object.keys(values).filter((name) => getError(name, values[name], values))
    setChecked(invalid)

    if (invalid.length > 0) event.currentTarget.elements[invalid[0]].focus()
    else onValid(values)
  }

  const reset = () => {
    setValues(initialValues)
    setChecked([])
  }

  return { fieldProps, handleSubmit, reset }
}
