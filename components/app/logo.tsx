export function Logo() {
  return (
    <span className="flex items-center gap-2">
      <span
        aria-hidden="true"
        className="relative flex size-8 items-center justify-center rounded-md border border-primary/40 bg-primary/10"
      >
        <span className="size-3.5 rounded-full border-2 border-primary" />
        <span className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-accent" />
      </span>
      <span className="text-base font-semibold tracking-tight text-foreground">
        Privacy<span className="text-primary">Lens</span>
      </span>
    </span>
  )
}
