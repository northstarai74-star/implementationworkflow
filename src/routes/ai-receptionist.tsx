import { createFileRoute } from "@tanstack/react-router";
import { AUDIT_URL } from "@/lib/site";

export const Route = createFileRoute("/ai-receptionist")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://www.auredux.com/ai-receptionist" }],
    meta: [
      { title: "AI Receptionist for Businesses | Auredux" },
      { name: "description", content: "Explore AI receptionist solutions for managing enquiries, follow-ups and appointments with Auredux." },
    ],
  }),
  component: AIReceptionist,
});

function AIReceptionist() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-16 text-foreground">
      <a href="/" className="text-sm underline">← Auredux home</a>
      <h1 className="mt-10 text-4xl font-semibold md:text-6xl">AI receptionist for your business</h1>
      <p className="mt-6 text-lg">Help your team manage customer enquiries and routine follow-ups with an AI receptionist designed around your business.</p>
      <a href={AUDIT_URL} target="_blank" rel="noopener noreferrer" className="btn-primary mt-8 inline-flex">Get your free AI audit</a>
      <h2 className="mt-16 text-2xl font-semibold">What it can help with</h2>
      <ul className="mt-5 list-disc space-y-3 pl-6"><li>Responding to common customer questions.</li><li>Capturing enquiry details for your team.</li><li>Supporting appointment and follow-up workflows.</li></ul>
      <h2 className="mt-12 text-2xl font-semibold">How we approach implementation</h2>
      <p className="mt-4">We begin by learning how your business handles enquiries, design a workflow around your requirements, and help implement and optimise the system.</p>
      <h2 className="mt-12 text-2xl font-semibold">Explore related services</h2>
      <p className="mt-4"><a className="underline" href="/ai-workflow-automation">AI workflow automation</a> can connect repetitive tasks across your operations.</p>
    </main>
  );
}
