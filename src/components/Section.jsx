import { motion as Motion } from 'framer-motion'

export default function Section({ id, eyebrow, title, children, className = '' }) {
  return (
    <section id={id} className={`scroll-mt-28 py-12 sm:py-16 ${className}`}>
      <Motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        {eyebrow ? (
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-primary-300">
            {eyebrow}
          </p>
        ) : null}
        {title ? (
          <h2 className="mt-3 text-balance text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
            {title}
          </h2>
        ) : null}
        <div className="mt-6">{children}</div>
      </Motion.div>
    </section>
  )
}

