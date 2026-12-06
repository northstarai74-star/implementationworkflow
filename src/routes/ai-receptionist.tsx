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
      <ul className="mt-5 list-disc space-y-3 pl-6"><li>Respond to common questions using information you provide.</li><li>Capture enquiry details for your team to review.</li><li>Support appointment and follow-up workflows.</li><li>Route questions that need a person to the appropriate team.</li></ul>
      <h2 className="mt-12 text-2xl font-semibold">An example enquiry workflow</h2>
      <p className="mt-4">A customer asks about an appointment. The receptionist can collect the requested service and contact details, answer an approved common question, and pass the enquiry to your team. Appointment handling and handoff rules depend on the workflow agreed with your business.</p>
      <h2 className="mt-12 text-2xl font-semibold">Where it can help</h2>
      <p className="mt-4">Dental clinics, salons and other appointment-based businesses can explore ways to organise enquiries. Real estate teams can consider a similar approach for property enquiries. Each workflow should be tailored to the business and its customers.</p>
      <h2 className="mt-12 text-2xl font-semibold">How we approach implementation</h2>
      <ol className="mt-5 list-decimal space-y-3 pl-6"><li>Review your enquiry channels, common questions and handoff needs.</li><li>Design the workflow and identify the information and systems it needs.</li><li>Implement and test the agreed workflow with your team.</li><li>Review performance and make improvements as requirements evolve.</li></ol>
      <h2 className="mt-12 text-2xl font-semibold">Questions about an AI receptionist</h2>
      <h3 className="mt-6 text-xl font-semibold">Can it use our existing tools?</h3>
      <p className="mt-2">The options depend on the tools, channels and access available. Share your current setup during the audit so the team can assess the integration.</p>
      <h3 className="mt-6 text-xl font-semibold">Can a person take over an enquiry?</h3>
      <p className="mt-2">A workflow can be designed to pass enquiries to your team. Agree the handoff conditions and responsibilities during planning.</p>
      <h2 className="mt-12 text-2xl font-semibold">Explore related services</h2>
      <p className="mt-4"><a className="underline" href="/ai-workflow-automation">AI workflow automation</a> can connect repetitive tasks across your operations.</p>
    </main>
  );
}
