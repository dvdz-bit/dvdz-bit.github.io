import { useEffect, useState } from 'react'
import type { Lang } from '../data/content'

interface CityTime {
  time: string
  isDay: boolean
}

function getCityTime(timeZone: string): CityTime {
  const now = new Date()
  const time = new Intl.DateTimeFormat('en-GB', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(now)

  const hour = Number(time.slice(0, 2))
  return {
    time,
    isDay: hour >= 6 && hour < 19,
  }
}

interface DualCityClockProps {
  lang: Lang
  variant?: 'hero' | 'footer'
}

export function DualCityClock({ lang, variant = 'hero' }: DualCityClockProps) {
  const [times, setTimes] = useState(() => ({
    hk: getCityTime('Asia/Hong_Kong'),
    ca: getCityTime('America/Edmonton'),
  }))

  useEffect(() => {
    const update = () => {
      setTimes({
        hk: getCityTime('Asia/Hong_Kong'),
        ca: getCityTime('America/Edmonton'),
      })
    }
    const timer = window.setInterval(update, 15000)
    return () => window.clearInterval(timer)
  }, [])

  const hkLabel = lang === 'zh' ? '香港' : 'HKG'
  const caLabel = lang === 'zh' ? '加拿大' : 'MT'

  return (
    <span className={`dual-clock dual-clock--${variant}`} aria-label="Hong Kong and Canada local time">
      <span className="clock-city">
        <span className={`clock-dot ${times.hk.isDay ? 'is-day' : 'is-night'}`} aria-hidden="true" />
        <span>{hkLabel}</span>
        <span className="clock-num">{times.hk.time}</span>
      </span>
      <span className="clock-sep" aria-hidden="true">
        ·
      </span>
      <span className="clock-city">
        <span className={`clock-dot ${times.ca.isDay ? 'is-day' : 'is-night'}`} aria-hidden="true" />
        <span>{caLabel}</span>
        <span className="clock-num">{times.ca.time}</span>
      </span>
    </span>
  )
}
