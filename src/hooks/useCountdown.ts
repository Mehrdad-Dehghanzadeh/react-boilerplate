import type { CountdownResult } from '@ts/Common'
import { useState, useEffect, useRef } from 'react'

function calculateTargetTime(targetTimestamp: number) {
  return targetTimestamp < 1e12 ? targetTimestamp * 1000 : targetTimestamp
}

export function useCountdown(targetTimestamp: number = 0): {
  timeLeft: CountdownResult
  start: (time: number) => void
} {
  const [targetTime, setTargetTime] = useState<number>(
    calculateTargetTime(targetTimestamp)
  )

  const interval = useRef<number | undefined>(undefined)

  const calculateTimeLeft = (): CountdownResult => {
    const diff = targetTime - Date.now()

    if (diff <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: true }
    }

    const seconds = Math.floor((diff / 1000) % 60)
    const minutes = Math.floor((diff / (1000 * 60)) % 60)
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))

    return { days, hours, minutes, seconds, isExpired: false }
  }

  const [timeLeft, setTimeLeft] = useState<CountdownResult>(calculateTimeLeft)

  const updateTime = () => {
    setTimeLeft(calculateTimeLeft())

    interval.current = setInterval(() => {
      const updated = calculateTimeLeft()
      setTimeLeft(updated)

      if (updated.isExpired) {
        clearInterval(interval.current)
      }
    }, 1000)
  }

  const start = (time: number) => {
    const value = calculateTargetTime(time)
    setTargetTime(value)
  }

  useEffect(() => {
    updateTime()
    return () => clearInterval(interval.current)
  }, [targetTime])

  useEffect(
    () => () => {
      clearInterval(interval.current)
    },
    []
  )

  return { timeLeft, start }
}
