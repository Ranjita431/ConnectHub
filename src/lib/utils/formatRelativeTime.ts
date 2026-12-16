export function formatRelativeTime(
  date: Date | string,
  now: Date = new Date(),
): string {
  const targetDate = date instanceof Date ? date : new Date(date)

  if (
    Number.isNaN(targetDate.getTime()) ||
    Number.isNaN(now.getTime())
  ) {
    return "Unknown time"
  }

  const differenceInSeconds = Math.round(
    (targetDate.getTime() - now.getTime()) / 1000,
  )

  const formatter = new Intl.RelativeTimeFormat("en", {
    numeric: "auto",
  })

  const units = [
    { limit: 60, seconds: 1, unit: "second" as const },
    { limit: 3600, seconds: 60, unit: "minute" as const },
    { limit: 86400, seconds: 3600, unit: "hour" as const },
    { limit: 604800, seconds: 86400, unit: "day" as const },
    { limit: 2629800, seconds: 604800, unit: "week" as const },
    { limit: 31557600, seconds: 2629800, unit: "month" as const },
    { limit: Infinity, seconds: 31557600, unit: "year" as const },
  ]

  const absoluteDifference = Math.abs(differenceInSeconds)
  const selectedUnit = units.find(
    ({ limit }) => absoluteDifference < limit,
  ) ?? units[units.length - 1]

  return formatter.format(
    Math.round(differenceInSeconds / selectedUnit.seconds),
    selectedUnit.unit,
  )
}
