import { motion } from 'framer-motion';
import { BadgeCheck, Ruler, Sparkles } from 'lucide-react';

function HeroSection({ title, chestSize, ease, overview, fitNotes }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="overflow-hidden rounded-[32px] bg-brand-900 text-white shadow-couture"
    >
      <div className="relative p-6 sm:p-7 md:p-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(232,201,130,0.35),transparent_28%),linear-gradient(135deg,rgba(180,84,127,0.24),transparent_55%)]" />
        <div className="relative flex flex-col gap-6">
          <div className="inline-flex min-h-[44px] w-fit items-center gap-2 rounded-full bg-white/12 px-4 py-2 text-base font-medium text-brand-50 backdrop-blur">
            <Sparkles className="h-5 w-5 text-accent-300" />
            Couture Draft Card
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
            <div className="space-y-4">
              <p className="text-base font-medium uppercase tracking-[0.25em] text-brand-100">
                Princess silhouette
              </p>
              <h1 className="max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
                {title}
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-brand-50/90 md:text-lg">
                {overview}
              </p>
            </div>

            <div className="rounded-[28px] border border-white/10 bg-white/10 p-5 backdrop-blur">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-500/25">
                  <Ruler className="h-6 w-6 text-accent-100" />
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-brand-100">Chest Size</p>
                  <p className="text-3xl font-semibold">{chestSize}&quot;</p>
                </div>
              </div>
              <p className="mt-4 text-base text-brand-50/85">{ease}</p>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {fitNotes.map((note, index) => (
              <div
                key={note}
                className="flex min-h-[44px] items-start gap-3 rounded-2xl bg-white/8 px-4 py-4 text-base text-brand-50/90"
              >
                <BadgeCheck className="mt-0.5 h-5 w-5 flex-none text-accent-300" />
                <span>{note}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}

export default HeroSection;
