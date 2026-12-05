"use client"

import { useRef, type KeyboardEvent } from "react"

export type TabItem = {
  id: string
  label: string
  count?: number
}

type SegmentedTabsProps = {
  ariaLabel: string
  idPrefix: string
  items: TabItem[]
  value: string
  onChange: (value: string) => void
}

export function SegmentedTabs({
  ariaLabel,
  idPrefix,
  items,
  value,
  onChange,
}: SegmentedTabsProps) {
  const refs = useRef<Array<HTMLButtonElement | null>>([])

  function handleKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    let nextIndex: number | undefined

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (index + 1) % items.length
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (index - 1 + items.length) % items.length
    } else if (event.key === "Home") {
      nextIndex = 0
    } else if (event.key === "End") {
      nextIndex = items.length - 1
    }

    if (nextIndex === undefined) return

    event.preventDefault()

    const nextItem = items[nextIndex]
    refs.current[nextIndex]?.focus()
    onChange(nextItem.id)
  }

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="border-hub-border bg-hub-surface-soft flex max-w-full scrollbar-none gap-1 overflow-x-auto rounded-full border p-1"
    >
      {items.map((item, index) => {
        const isSelected = item.id === value

        return (
          <button
            key={item.id}
            ref={(element) => {
              refs.current[index] = element
            }}
            id={`${idPrefix}-tab-${item.id}`}
            type="button"
            role="tab"
            aria-selected={isSelected}
            aria-controls={`${idPrefix}-panel`}
            tabIndex={isSelected ? 0 : -1}
            onClick={() => onChange(item.id)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            className={`focus-visible:outline-hub-focus inline-flex min-h-9 shrink-0 items-center gap-2 rounded-full px-4 text-xs font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none ${
              isSelected
                ? "bg-hub-surface text-hub-brand-mark shadow-[0_2px_8px_rgba(40,22,65,0.08)]"
                : "text-hub-subtle hover:bg-hub-surface/70 hover:text-hub-ink"
            } `}
          >
            {item.label}

            {item.count !== undefined && (
              <span
                className={`text-[10px] tabular-nums ${
                  isSelected
                    ? "text-hub-brand-mark font-bold"
                    : "text-hub-muted font-medium"
                } `}
              >
                {item.count}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}

export function TabPanel({
  idPrefix,
  value,
  children,
  className = "",
}: {
  idPrefix: string
  value: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      id={`${idPrefix}-panel`}
      role="tabpanel"
      aria-labelledby={`${idPrefix}-tab-${value}`}
      tabIndex={0}
      className={className}
    >
      {children}
    </div>
  )
}
