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
      <Header />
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
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <MobileCTA />
    </div>
  );
}
