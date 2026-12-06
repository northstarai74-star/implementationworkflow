import { createFileRoute } from "@tanstack/react-router";
import { AUDIT_URL } from "@/lib/site";

export const Route = createFileRoute("/ai-workflow-automation")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://www.auredux.com/ai-workflow-automation" }],
    meta: [
      { title: "AI Workflow Automation Services | Auredux" },
      { name: "description", content: "Automate repetitive workflows, lead follow-ups and data entry with AI workflow automation from Auredux." },
    ],
  }),
  component: WorkflowAutomation,
});

function WorkflowAutomation() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-16 text-foreground">
      <a href="/" className="text-sm underline">← Auredux home</a>
      <h1 className="mt-10 text-4xl font-semibold md:text-6xl">AI workflow automation services</h1>
      <p className="mt-6 text-lg">Connect the tools and repetitive tasks that keep your business running, from lead follow-ups to data entry.</p>
      <a href={AUDIT_URL} target="_blank" rel="noopener noreferrer" className="btn-primary mt-8 inline-flex">Get your free AI audit</a>
      <h2 className="mt-16 text-2xl font-semibold">Workflows to explore</h2>
      <ul className="mt-5 list-disc space-y-3 pl-6"><li>Capture and organise incoming enquiries.</li><li>Trigger follow-ups when a new lead arrives.</li><li>Move routine information between business tools.</li></ul>
      <h2 className="mt-12 text-2xl font-semibold">How we work</h2>
      <p className="mt-4">We review your current processes, design a suitable workflow, then help implement and optimise it around the way your team works.</p>
      <h2 className="mt-12 text-2xl font-semibold">Explore related services</h2>
      <p className="mt-4">See how an <a className="underline" href="/ai-receptionist">AI receptionist</a> can support customer enquiries and follow-ups.</p>
    </main>
  );
}
