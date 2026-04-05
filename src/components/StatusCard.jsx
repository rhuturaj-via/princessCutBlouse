import { LoaderCircle, RefreshCcw, TriangleAlert } from 'lucide-react';
import clsx from 'clsx';

const tones = {
  loading: {
    panel: 'bg-white/88 ring-brand-100',
    iconWrap: 'bg-brand-100 text-brand-700',
    icon: LoaderCircle,
  },
  error: {
    panel: 'bg-white/92 ring-rose-200',
    iconWrap: 'bg-rose-100 text-rose-600',
    icon: TriangleAlert,
  },
};

function StatusCard({ title, message, tone, actionLabel, onAction }) {
  const toneConfig = tones[tone];
  const Icon = toneConfig.icon;

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-6 sm:px-5">
      <section
        className={clsx(
          'w-full max-w-lg rounded-[32px] p-6 shadow-couture ring-1 backdrop-blur sm:p-8',
          toneConfig.panel
        )}
      >
        <div className={clsx('flex h-14 w-14 items-center justify-center rounded-3xl', toneConfig.iconWrap)}>
          <Icon className={clsx('h-7 w-7', tone === 'loading' && 'animate-spin')} />
        </div>

        <h1 className="mt-5 text-3xl font-semibold tracking-tight text-ink-900">{title}</h1>
        <p className="mt-3 text-base leading-relaxed text-ink-700">{message}</p>

        {actionLabel ? (
          <button
            type="button"
            onClick={onAction}
            className="mt-6 inline-flex min-h-[44px] min-w-[44px] items-center gap-2 rounded-full bg-ink-900 px-5 py-3 text-base font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-ink-700"
          >
            <RefreshCcw className="h-5 w-5" />
            {actionLabel}
          </button>
        ) : null}
      </section>
    </main>
  );
}

export default StatusCard;
