import { BrandButton } from '@qpilot/ui';

const features = [
  'Record click, input, select, and navigation events',
  'Capture structured workflow context for future AI analysis',
  'Generate a reusable application journey from completed sessions'
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-12 text-slate-900">
      <div className="mx-auto max-w-5xl space-y-8">
        <section className="rounded-[2rem] bg-white p-12 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Phase 1 foundation</p>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight">QPilot</h1>
          <p className="mt-4 max-w-2xl leading-8 text-slate-600">
            Record Once. Automate Forever.
          </p>
          <p className="mt-4 max-w-2xl leading-8 text-slate-600">
            QPilot captures manual QA journeys as structured workflow events so future automation and AI agents can reason over them.
          </p>
          <div className="mt-6 flex gap-4">
            <BrandButton label="View architecture" onClick={() => window.open('/docs/architecture.md', '_blank')} />
          </div>
        </section>

        <section className="rounded-[2rem] bg-slate-900 p-8 text-slate-50">
          <h2 className="text-xl font-semibold">Current MVP</h2>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-slate-300">
            {features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
