import { useEffect, useState } from 'react';
import { Ruler, Scissors, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import HeroSection from './components/HeroSection';
import MeasurementGrid from './components/MeasurementGrid';
import DraftSection from './components/DraftSection';
import NotesPanel from './components/NotesPanel';
import StatusCard from './components/StatusCard';

function App() {
  const [draft, setDraft] = useState(null);
  const [status, setStatus] = useState('loading');

  const loadDraft = async () => {
    setStatus('loading');

    try {
      const response = await fetch('/api/draft/princess-cut-blouse?chest=40');
      if (!response.ok) {
        throw new Error('Unable to load the draft details.');
      }

      const data = await response.json();
      setDraft(data);
      setStatus('ready');
    } catch (error) {
      console.error(error);
      setStatus('error');
    }
  };

  useEffect(() => {
    loadDraft();
  }, []);

  if (status === 'loading') {
    return (
      <StatusCard
        title="Preparing the size 40 draft"
        message="Loading the measurements, shaping notes, and princess seam guide."
        tone="loading"
      />
    );
  }

  if (status === 'error' || !draft) {
    return (
      <StatusCard
        title="The draft did not load"
        message="Check the draft route and reload the page."
        tone="error"
        actionLabel="Retry"
        onAction={loadDraft}
      />
    );
  }

  return (
    <main className="px-4 py-6 sm:px-5 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 md:gap-8">
        <HeroSection
          title={draft.title}
          chestSize={draft.chestSize}
          ease={draft.ease}
          overview={draft.overview}
          fitNotes={draft.fitNotes}
        />

        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.08 }}
          className="grid gap-6 md:grid-cols-[1.2fr_0.8fr]"
        >
          <MeasurementGrid measurements={draft.measurements} />
          <NotesPanel
            title="Seam Allowance"
            icon={Scissors}
            items={draft.seamAllowances.map((item) => `${item.edge}: ${item.value}`)}
            accent="gold"
          />
        </motion.section>

        <section className="grid gap-6 lg:grid-cols-3">
          <DraftSection title="Back Draft" icon={Ruler} steps={draft.backDraft} delay={0.14} />
          <DraftSection title="Front Draft" icon={Sparkles} steps={draft.frontDraft} delay={0.2} />
          <DraftSection title="Princess Line" icon={Scissors} steps={draft.princessLine} delay={0.26} />
        </section>

        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.32 }}
          className="grid gap-6 md:grid-cols-2"
        >
          <NotesPanel
            title="Cutting Notes"
            icon={Scissors}
            items={draft.cuttingNotes}
            accent="rose"
          />
          <NotesPanel
            title="Draft Summary"
            icon={Ruler}
            items={[
              `Draft width on bust line: ${draft.measurements[2].value} inches`,
              'Princess seam should pass through the bust point and absorb the waist shaping.',
              'Use actual waist, blouse length, and bust height before final cutting.',
            ]}
            accent="ink"
          />
        </motion.section>
      </div>
    </main>
  );
}

export default App;
