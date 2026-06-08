export function calculateProgress(
  currentTime,
  duration
) {

  if (!duration) return 0

  return (
    currentTime /
    duration
  ) * 100
}

export function calculateSeekTime(
  percentage,
  duration
) {

  return (
    (percentage / 100) *
    duration
  )
}

export function getVolume(
  value
) {

  return value / 100
}