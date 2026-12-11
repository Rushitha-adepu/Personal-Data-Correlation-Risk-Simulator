import { cn } from '@/lib/utils'
import { SENSITIVITY_TONE, type Tone } from '@/lib/scoring'
import type { Sensitivity } from '@/lib/privacy-data'

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow: string
  title: string
  description: string
  actions?: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="flex max-w-2xl flex-col gap-2">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">{eyebrow}</p>
        <h1 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">{title}</h1>
        <p className="text-pretty leading-relaxed text-muted-foreground">{description}</p>
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  )
}

export function PageContainer({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 md:px-6 md:py-12">{children}</div>
}

export function Panel({
  title,
  description,
  action,
  className,
  children,
}: {
  title?: string
  description?: string
  action?: React.ReactNode
  className?: string
  children: React.ReactNode
}) {
  return (
    <section className={cn('flex flex-col gap-4 rounded-xl border border-border bg-card p-5', className)}>
      {(title || action) && (
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            {title && <h2 className="text-base font-semibold">{title}</h2>}
            {description && <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>}
          </div>
          {action}
        </div>
      )}
      {children}
    </section>
  )
}

const TONE_BADGE: Record<Tone, string> = {
  destructive: 'border-destructive/30 bg-destructive/10 text-destructive',
  primary: 'border-primary/30 bg-primary/10 text-primary',
  accent: 'border-accent/30 bg-accent/10 text-accent',
}

export function Badge({ tone, children }: { tone: Tone | 'muted'; children: React.ReactNode }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-mono text-xs',
        tone === 'muted' ? 'border-border bg-secondary text-muted-foreground' : TONE_BADGE[tone],
      )}
    >
      {children}
    </span>
  )
}

export function SensitivityBadge({ level }: { level: Sensitivity }) {
  return <Badge tone={SENSITIVITY_TONE[level]}>{level}</Badge>
}

export function Stat({ label, value, hint }: { label: string; value: React.ReactNode; hint?: string }) {
  return (
    <div className="flex flex-col gap-1 rounded-lg border border-border bg-background/40 p-4">
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className="font-mono text-2xl font-medium">{value}</span>
      {hint && <span className="text-xs text-muted-foreground">{hint}</span>}
    </div>
  )
}
