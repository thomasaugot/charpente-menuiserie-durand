"use client"

import { forwardRef, type InputHTMLAttributes } from "react"

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  // Visible label, linked to the input with htmlFor (a placeholder is NOT a label)
  label: string
  // Also used as the id of the input
  name: string
  error?: string
}

// Text field drawn as a line: the label sits above the input, the bottom border is the
// field's edge. On focus that edge turns primary and thickens (.field-line in
// accessibility.css), never a ring around the box.
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, name, error, className = "", ...props },
  ref,
) {
  const errorId = error ? `${name}-error` : undefined

  return (
    <div>
      <div
        className={`field-line flex flex-col border-b-2 transition-colors duration-300 ${
          error ? "border-danger" : "border-text/20"
        }`}
      >
        <label htmlFor={name} className="font-display text-text/70 tracking-wide">
          {label}
        </label>
        <input
          ref={ref}
          id={name}
          name={name}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={errorId}
          className={`keyboard-focus-ring font-display text-text placeholder:text-text-subtle mt-2 w-full bg-transparent! pb-2 ${className}`}
          {...props}
        />
      </div>
      {error && (
        <p id={errorId} role="alert" className="text-body-sm text-danger mt-1">
          {error}
        </p>
      )}
    </div>
  )
})
