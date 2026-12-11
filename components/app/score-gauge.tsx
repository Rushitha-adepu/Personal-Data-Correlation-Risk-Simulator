import { cn } from '@/lib/utils'
import { riskBand, TONE_STROKE, TONE_TEXT } from '@/lib/scoring'

export function ScoreGauge({
  score,
  label = 'Exposure score',
  size = 'lg',
}: {
  score: number
  label?: string
  size?: 'lg' | 'md'
}) {
  const band = riskBand(score)
  const radius = 52
  const circumference = 2 * Math.PI * radius
  const arc = circumference * 0.75
  const filled = arc * (score / 100)

  return (
    <figure className="flex flex-col items-center gap-2">
      <div className={cn('relative', size === 'lg' ? 'size-52' : 'size-40')}>
        <svg viewBox="0 0 120 120" className="size-full -rotate-[225deg]" aria-hidden="true">
          <circle
            cx="60"
            cy="60"
            r={radius}
            fill="none"
            strokeWidth="9"
            strokeLinecap="round"
            className="stroke-secondary"
            strokeDasharray={`${arc} ${circumference}`}
          />
          <circle
            cx="60"
            cy="60"
            r={radius}
            fill="none"
            strokeWidth="9"
            strokeLinecap="round"
            className={cn(TONE_STROKE[band.tone], 'transition-[stroke-dasharray] duration-700 ease-out')}
            strokeDasharray={`${filled} ${circumference}`}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={cn('font-mono font-medium', size === 'lg' ? 'text-5xl' : 'text-4xl')}>{score}</span>
          <span className={cn('text-sm font-medium', TONE_TEXT[band.tone])}>{band.label} risk</span>
        </div>
      </div>
      <figcaption className="text-xs text-muted-foreground">
        {label} <span className="sr-only">: {score} out of 100, {band.label} risk</span>
      </figcaption>
    </figure>
  )
}
