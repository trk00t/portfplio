import { useEffect, useRef, useState } from 'react'

export default function ProjectPreview({
  src,
  title,
  subtitle,
  displayUrl,
  badge,
  stack = [],
  featured = false,
}) {
  const imgRef = useRef(null)
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    setLoaded(false)
    setFailed(false)
    const img = imgRef.current
    if (!img) {
      return
    }
    if (img.complete) {
      if (img.naturalWidth > 0) {
        setLoaded(true)
      } else {
        setFailed(true)
      }
    }
  }, [src])

  const containerClasses = featured
    ? 'relative aspect-[16/9] sm:aspect-[21/9] max-h-[360px] w-full overflow-hidden border-b border-sky-400/15 bg-[#030712]'
    : 'relative aspect-[16/10] w-full overflow-hidden border-b border-slate-800/80 bg-[#030712]'

  return (
    <div className={containerClasses}>
      {(!loaded || failed) && (
        <div className="parallax-media absolute inset-0 flex flex-col justify-between p-4 sm:p-6">
          <div
            className="pointer-events-none absolute inset-0 opacity-60"
            style={{
              backgroundImage:
                'radial-gradient(ellipse 70% 60% at 50% 0%, rgba(56, 189, 248, 0.14), transparent 70%), linear-gradient(to right, rgba(148, 163, 184, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.05) 1px, transparent 1px)',
              backgroundSize: '100% 100%, 32px 32px, 32px 32px',
            }}
            aria-hidden="true"
          />

          <div className="relative z-10 flex items-center justify-between gap-2 rounded-lg border border-slate-800/90 bg-[#0F172A]/85 px-3 py-2 backdrop-blur-sm">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-slate-700" />
              <span className="h-2 w-2 rounded-full bg-slate-700" />
              <span className="h-2 w-2 rounded-full bg-slate-700" />
            </div>
            <span className="truncate rounded-md border border-slate-800 bg-[#030712]/90 px-2.5 py-0.5 font-mono text-[11px] text-slate-300">
              {displayUrl || subtitle}
            </span>
            {badge ? (
              <span className="hidden rounded-full border border-sky-400/30 bg-sky-400/10 px-2 py-0.5 text-[10px] font-semibold text-sky-300 sm:inline-flex">
                {badge}
              </span>
            ) : (
              <span className="h-2 w-6" aria-hidden="true" />
            )}
          </div>

          <div className="relative z-10 my-auto grid grid-cols-12 gap-3 pt-3">
            <div className="col-span-7 flex flex-col justify-between rounded-xl border border-slate-800/80 bg-[#0F172A]/75 p-3.5 sm:p-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-widest text-sky-400">
                  {subtitle}
                </p>
                <p className="mt-1 truncate font-heading text-sm font-bold text-slate-100 sm:text-base">
                  {title}
                </p>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {stack.slice(0, featured ? 4 : 3).map((item) => (
                  <span
                    key={item}
                    className="rounded border border-slate-800 bg-[#030712]/90 px-2 py-0.5 text-[10px] font-medium text-slate-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="col-span-5 flex flex-col justify-between gap-2">
              <div className="flex-1 rounded-xl border border-slate-800/80 bg-[#0F172A]/60 p-3">
                <div className="h-1.5 w-10 rounded-full bg-sky-400/50" />
                <div className="mt-2.5 h-2 w-full rounded bg-slate-800" />
                <div className="mt-1.5 h-2 w-3/4 rounded bg-slate-800/80" />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="h-7 rounded-lg border border-slate-800/80 bg-[#0F172A]/60" />
                <div className="h-7 rounded-lg border border-sky-400/20 bg-sky-400/10" />
              </div>
            </div>
          </div>
        </div>
      )}

      {!failed && src && (
        <img
          ref={imgRef}
          src={src}
          alt={`${title} preview`}
          loading="eager"
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => {
            setLoaded(false)
            setFailed(true)
          }}
          className={`parallax-media absolute inset-0 z-[5] h-full w-full object-cover object-top ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      <div
        className="pointer-events-none absolute inset-0 z-10 bg-linear-to-t from-[#0F172A] via-[#0F172A]/25 to-transparent"
        aria-hidden="true"
      />
    </div>
  )
}
