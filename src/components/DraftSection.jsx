import { motion } from 'framer-motion';

function DraftSection({ title, icon: Icon, steps, delay }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.38, delay }}
      className="rounded-[28px] bg-white/85 p-5 shadow-couture ring-1 ring-brand-100 backdrop-blur sm:p-6"
    >
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ink-900 text-brand-50">
          <Icon className="h-5 w-5" />
        </div>
        <h2 className="text-2xl font-semibold tracking-tight text-ink-900">{title}</h2>
      </div>

      <div className="space-y-3">
        {steps.map((step, index) => (
          <div key={step} className="flex gap-3 rounded-3xl bg-brand-50/70 px-4 py-4">
            <div className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-brand-600 text-sm font-semibold text-white">
              {index + 1}
            </div>
            <p className="text-base leading-relaxed text-ink-800">{step}</p>
          </div>
        ))}
      </div>
    </motion.section>
  );
}

export default DraftSection;
