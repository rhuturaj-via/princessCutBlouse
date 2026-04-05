import { motion } from 'framer-motion';
import clsx from 'clsx';

const accentClasses = {
  gold: 'bg-accent-100 text-accent-600',
  rose: 'bg-brand-100 text-brand-700',
  ink: 'bg-ink-100 text-ink-900',
};

function NotesPanel({ title, icon: Icon, items, accent }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.38, delay: 0.12 }}
      className="rounded-[28px] bg-white/88 p-5 shadow-couture ring-1 ring-brand-100 backdrop-blur sm:p-6"
    >
      <div className="mb-5 flex items-center gap-3">
        <div
          className={clsx(
            'flex h-11 w-11 items-center justify-center rounded-2xl',
            accentClasses[accent]
          )}
        >
          <Icon className="h-5 w-5" />
        </div>
        <h2 className="text-2xl font-semibold tracking-tight text-ink-900">{title}</h2>
      </div>

      <div className="space-y-3">
        {items.map((item, index) => (
          <div key={item} className="flex gap-3 rounded-3xl bg-white px-4 py-4 shadow-sm">
            <div className="pt-1 text-sm font-semibold text-brand-600">{String(index + 1).padStart(2, '0')}</div>
            <p className="text-base leading-relaxed text-ink-800">{item}</p>
          </div>
        ))}
      </div>
    </motion.section>
  );
}

export default NotesPanel;
