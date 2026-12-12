"use client"

import { forwardRef, type TextareaHTMLAttributes } from "react"

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  // Visible label, linked to the field with htmlFor
  label: string
  // Also used as the id of the field
  name: string
  error?: string
}

// Multi-line version of Input: same line-drawn field, same focus behaviour.
export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(function TextArea(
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
        <textarea
          ref={ref}
          id={name}
          name={name}
          rows={5}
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
