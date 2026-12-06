import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Problems, Solutions, Process, Industries, FAQ } from "@/components/site/Content";
import { WorkflowDemo } from "@/components/site/WorkflowDemo";
import { Calculator } from "@/components/site/Calculator";
import { FinalCTA, Footer } from "@/components/site/Footer";
import { Stats } from "@/components/site/Stats";
import { Dashboard } from "@/components/site/Dashboard";
import { MobileCTA } from "@/components/site/MobileCTA";
import { usePagePolish } from "@/components/site/useEffects";

export const Route = createFileRoute("/")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://www.auredux.com/" }],
    meta: [
      { title: "AI Business Automation Services | Auredux" },
      { name: "description", content: "Automate workflows, follow up with leads, and manage customer enquiries with AI solutions from Auredux." },
      { property: "og:title", content: "AI Business Automation Services | Auredux" },
      { property: "og:description", content: "Automate workflows, follow up with leads, and manage customer enquiries with AI solutions from Auredux." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  usePagePolish();
  return (
    <div className="min-h-screen">
      <script type="application/ld+json">{JSON.stringify({ "@context": "https://schema.org", "@type": "Organization", name: "Auredux", url: "https://www.auredux.com/" })}</script><Header />
      <main>
        <Hero />
        <Stats />
        <Dashboard />
        <Problems />
        <Solutions />
        <nav aria-label="Explore services" className="mx-auto flex max-w-6xl flex-wrap gap-6 px-6 pb-10">
          <a className="underline" href="/ai-receptionist">Explore AI receptionist services</a>
          <a className="underline" href="/ai-workflow-automation">Explore AI workflow automation</a>
        </nav>
        <Process />
        <WorkflowDemo />
        <Calculator />
        <Industries />
        <section className="mx-auto max-w-6xl px-6 py-12" aria-labelledby="industry-examples">
          <h2 id="industry-examples" className="text-3xl font-semibold">Automation examples by industry</h2>
          <div className="mt-6 grid gap-8 md:grid-cols-2">
            <div><h3 className="text-xl font-semibold">Dental clinics</h3><p className="mt-3">An enquiry workflow can capture appointment requests and help the team follow up. Explore an <a className="underline" href="/ai-receptionist">AI receptionist</a> for customer enquiries.</p></div>
            <div><h3 className="text-xl font-semibold">Real estate</h3><p className="mt-3">A lead workflow can organise enquiries and trigger follow-ups for the sales team. Explore <a className="underline" href="/ai-workflow-automation">AI workflow automation</a>.</p></div>
          </div>
        </section>
        <FAQ />
        <section className="mx-auto max-w-6xl px-6 py-12" aria-labelledby="implementation-questions">
          <h2 id="implementation-questions" className="text-3xl font-semibold">Planning your automation</h2>
          <div className="mt-6 space-y-6">
            <div><h3 className="text-xl font-semibold">How does implementation begin?</h3><p className="mt-2">We start by learning about your operations and identifying workflows to automate, then design an approach around your requirements.</p></div>
            <div><h3 className="text-xl font-semibold">Can automation work with our existing tools?</h3><p className="mt-2">Integration depends on the tools and workflow involved. Discuss your current systems during the AI audit so the team can assess the right approach.</p></div>
            <div><h3 className="text-xl font-semibold">How do we get started?</h3><p className="mt-2">Use the free AI audit link to discuss your business processes and the support you need.</p></div>
          </div>
        </section>
        <FinalCTA />
      </main>
      <Footer />
      <MobileCTA />
    </div>
  );
}
