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
      <ul className="mt-5 list-disc space-y-3 pl-6"><li>Capture and organise incoming enquiries.</li><li>Trigger follow-ups when a new lead arrives.</li><li>Move routine information between business tools.</li><li>Bring information together for the team to review.</li></ul>
      <h2 className="mt-12 text-2xl font-semibold">An example lead follow-up workflow</h2>
      <p className="mt-4">When a potential customer sends an enquiry, a workflow can record the details, notify the sales team and prepare a follow-up. The trigger, message and handoff can be designed around your process and the tools you use.</p>
      <h2 className="mt-12 text-2xl font-semibold">Where it can help</h2>
      <p className="mt-4">Real estate teams can explore lead follow-up workflows. Appointment-based businesses can organise enquiries and reminders. The right workflow depends on where repetitive work occurs in your business.</p>
      <h2 className="mt-12 text-2xl font-semibold">How we work</h2>
      <ol className="mt-5 list-decimal space-y-3 pl-6"><li>Review the current process and identify repetitive steps.</li><li>Map the trigger, actions, tools and points where people need to review work.</li><li>Implement and test the agreed workflow with your team.</li><li>Monitor the workflow and refine it as requirements change.</li></ol>
      <h2 className="mt-12 text-2xl font-semibold">Questions about workflow automation</h2>
      <h3 className="mt-6 text-xl font-semibold">Can it connect to our current tools?</h3>
      <p className="mt-2">Integration depends on the systems, interfaces and access available. Share your setup during the audit so the team can assess the options.</p>
      <h3 className="mt-6 text-xl font-semibold">How do we choose a first workflow?</h3>
      <p className="mt-2">Start by listing repetitive tasks, their frequency and where handoffs slow down. The audit can help identify a suitable process to assess first.</p>
      <p className="mt-8">Read our guide on <a className="underline" href="/how-to-choose-workflow-automation">how to choose a workflow to automate</a>.</p><h2 className="mt-12 text-2xl font-semibold">Explore related services</h2>
      <p className="mt-4">See how an <a className="underline" href="/ai-receptionist">AI receptionist</a> can support customer enquiries and follow-ups.</p>
    </main>
  );
}
