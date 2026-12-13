"use client"

import { useState, type ReactNode } from "react"
import { Eye, EyeOff, LockKeyhole } from "lucide-react"
import type { UseFormRegisterReturn } from "react-hook-form"

type PasswordFieldProps = {
  id: string
  label: string
  autoComplete: string
  placeholder: string
  registration: UseFormRegisterReturn
  error?: string
  hint?: string
  labelAccessory?: ReactNode
}

export default function PasswordField({
  id,
  label,
  autoComplete,
  placeholder,
  registration,
  error,
  hint,
  labelAccessory,
}: PasswordFieldProps) {
  const [showPassword, setShowPassword] = useState(false)
  const errorId = `${id}-error`
  const hintId = `${id}-hint`

  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <label htmlFor={id} className="text-hub-body text-sm font-semibold">
          {label}
        </label>
        {labelAccessory}
      </div>

      <div className="relative">
        <LockKeyhole
          size={18}
          aria-hidden="true"
          className="text-hub-subtle absolute top-1/2 left-4 -translate-y-1/2"
        />

        <input
          {...registration}
          id={id}
          type={showPassword ? "text" : "password"}
          autoComplete={autoComplete}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : hint ? hintId : undefined}
          className="border-hub-border-control bg-hub-input-surface text-hub-ink placeholder:text-hub-placeholder focus:border-hub-focus focus:ring-hub-focus/15 hover:border-hub-primary-border h-12 w-full rounded-xl border pr-12 pl-11 text-sm transition outline-none focus:ring-4"
        />

        <button
          type="button"
          aria-label={`${showPassword ? "Hide" : "Show"} ${label.toLowerCase()}`}
          aria-pressed={showPassword}
          onClick={() => setShowPassword((visible) => !visible)}
          className="text-hub-subtle hover:text-hub-body absolute top-1/2 right-4 -translate-y-1/2 transition-colors"
        >
          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>

      {error ? (
        <p id={errorId} role="alert" className="text-hub-danger mt-1.5 text-xs">
          {error}
        </p>
      ) : hint ? (
        <p id={hintId} className="text-hub-muted mt-2 text-xs">
          {hint}
        </p>
      ) : null}
    </div>
  )
}
