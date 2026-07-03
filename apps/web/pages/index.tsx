import { BrandButton } from '@qpilot/ui';

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-12 text-slate-900">
      <div className="mx-auto max-w-5xl space-y-8">
        <section className="rounded-[2rem] bg-white p-12 shadow-sm">
          <h1 className="text-4xl font-extrabold tracking-tight">QPilot</h1>
          <p className="mt-4 max-w-2xl leading-8 text-slate-600">
            AI-powered QA orchestration with workflow recording, Playwright automation generation, and enterprise-grade services.
          </p>
          <BrandButton label="Get Started" onClick={() => window.alert('QPilot is enterprise-ready.')} />
        </section>
      </div>
    </main>
  );
}
