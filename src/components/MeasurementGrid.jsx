import { motion } from 'framer-motion';
import { Ruler } from 'lucide-react';

function MeasurementGrid({ measurements }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
      className="rounded-[28px] bg-white/90 p-5 shadow-couture ring-1 ring-brand-100 backdrop-blur sm:p-6"
    >
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-100 text-brand-700">
          <Ruler className="h-5 w-5" />
        </div>
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-ink-900">Key Measurements</h2>
          <p className="text-base text-ink-700">Use this chart while marking the base block.</p>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {measurements.map((item, index) => (
          <motion.article
            key={item.label}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.06 * index }}
            className="rounded-3xl bg-gradient-to-br from-brand-50 to-white p-4 shadow-sm"
          >
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-brand-600">{item.label}</p>
            <p className="mt-2 text-3xl font-semibold tracking-tight text-ink-900">{item.value}</p>
            <p className="mt-2 text-base leading-relaxed text-ink-700">{item.note}</p>
          </motion.article>
        ))}
      </div>
    </motion.section>
  );
}

export default MeasurementGrid;
