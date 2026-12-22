import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { LEADS_API_URL } from "@/lib/site";

// Private page: your North Star AI leads and outreach results, read live from
// Airtable through the dashboard API. It asks for the dashboard password,
// is hidden from search engines and is not linked from the site.
export const Route = createFileRoute("/leads")({
  head: () => ({
    meta: [
      { title: "Leads | Auredux" },
      { name: "robots", content: "noindex, nofollow, noarchive" },
    ],
  }),
  component: Leads,
});

type Lead = {
  company: string; firstName: string; email: string; subject: string; step: string; status: string;
  planned: string; sent: string; delivery: string; reply: string; replyDate: string; replyWords: string;
  style: string; market: string;
};
type Day = { date: string; newLeads: number; sent: number; delivered: number; bounced: number; replies: number; positive: number; meetings: number; drafts: number };
type Data = {
  fetchedAt: string; today: string;
  totals: { sent: number; bounced: number; replies: number; positive: number; awaitingApproval: number; queued: number };
  days: Day[]; leads: Lead[];
};

const KEY = "auredux-leads-pw";
const FILTERS = ["All", "Replied", "Sent", "Approved", "Draft"] as const;

function Leads() {
  const [password, setPassword] = useState("");
  const [input, setInput] = useState("");
  const [data, setData] = useState<Data | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");

  useEffect(() => {
    const saved = sessionStorage.getItem(KEY);
    if (saved) setPassword(saved);
  }, []);

  useEffect(() => {
    if (!password) return;
    let stop = false;
    setLoading(true);
    setError("");
    fetch(LEADS_API_URL, { headers: { "x-dashboard-password": password }, cache: "no-store" })
      .then(async (r) => {
        const body = await r.json().catch(() => ({}));
        if (r.status === 401) throw new Error("That password didn't work.");
        if (!r.ok) throw new Error(body.error || "The leads could not be loaded.");
        return body as Data;
      })
      .then((d) => { if (!stop) { setData(d); sessionStorage.setItem(KEY, password); } })
      .catch((e: Error) => { if (!stop) { setError(e.message); setData(null); sessionStorage.removeItem(KEY); setPassword(""); } })
      .finally(() => { if (!stop) setLoading(false); });
    return () => { stop = true; };
  }, [password]);

  const shown = useMemo(() => {
    if (!data) return [];
    if (filter === "All") return data.leads;
    if (filter === "Replied") return data.leads.filter((l) => l.reply);
    return data.leads.filter((l) => l.status === filter);
  }, [data, filter]);

  if (!data) {
    return (
      <main className="mx-auto flex min-h-screen max-w-sm flex-col justify-center px-6 text-foreground">
        <h1 className="text-3xl font-semibold">Leads</h1>
        <p className="mt-3 text-foreground/70">This page is private. Enter your dashboard password.</p>
        <form
          className="mt-6 flex flex-col gap-3"
          onSubmit={(e) => { e.preventDefault(); setPassword(input); }}
        >
          <input
            type="password"
            autoComplete="current-password"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="rounded-lg border border-white/15 bg-white/5 px-4 py-3"
            aria-label="Dashboard password"
          />
          <button type="submit" className="btn-primary" disabled={loading || !input}>
            {loading ? "Loading..." : "Show my leads"}
          </button>
          {error && <p className="text-sm text-red-400">{error}</p>}
        </form>
      </main>
    );
  }

  const t = data.totals;
  const tiles: [string, number][] = [
    ["Emails sent", t.sent], ["Bounced", t.bounced], ["Replies", t.replies],
    ["Interested", t.positive], ["Waiting for your approval", t.awaitingApproval], ["Approved, queued", t.queued],
  ];

  return (
    <main className="mx-auto max-w-6xl px-6 py-10 text-foreground">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold">Leads and outreach</h1>
        <div className="flex items-center gap-3 text-sm text-foreground/70">
          <span>Updated {new Date(data.fetchedAt).toLocaleString()}</span>
          <button className="underline" onClick={() => { sessionStorage.removeItem(KEY); setData(null); setPassword(""); setInput(""); }}>Sign out</button>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-6">
        {tiles.map(([label, n]) => (
          <div key={label} className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <div className="text-2xl font-semibold">{n}</div>
            <div className="mt-1 text-xs text-foreground/70">{label}</div>
          </div>
        ))}
      </div>

      {data.days.length > 0 && (
        <section className="mt-10">
          <h2 className="text-xl font-semibold">Daily performance</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-foreground/60">
                <tr>{["Date", "New leads", "Sent", "Delivered", "Bounced", "Replies", "Interested", "Meetings", "Drafts waiting"].map((h) => <th key={h} className="py-2 pr-4 font-medium">{h}</th>)}</tr>
              </thead>
              <tbody>
                {data.days.map((d) => (
                  <tr key={d.date} className="border-t border-white/10">
                    <td className="py-2 pr-4">{d.date}</td><td className="pr-4">{d.newLeads}</td><td className="pr-4">{d.sent}</td>
                    <td className="pr-4">{d.delivered}</td><td className="pr-4">{d.bounced}</td><td className="pr-4">{d.replies}</td>
                    <td className="pr-4">{d.positive}</td><td className="pr-4">{d.meetings}</td><td className="pr-4">{d.drafts}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <section className="mt-10">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="mr-4 text-xl font-semibold">Prospects</h2>
          {FILTERS.map((f) => (
            <button key={f} onClick={() => setFilter(f)} className={"rounded-full border px-3 py-1 text-sm " + (f === filter ? "border-white/60" : "border-white/15 text-foreground/70")}>{f}</button>
          ))}
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-foreground/60">
              <tr>{["Company", "Contact", "Email", "Step", "Status", "Planned", "Sent", "Delivery", "Reply"].map((h) => <th key={h} className="py-2 pr-4 font-medium">{h}</th>)}</tr>
            </thead>
            <tbody>
              {shown.map((l, i) => (
                <tr key={l.email + l.step + i} className="border-t border-white/10 align-top">
                  <td className="py-2 pr-4">{l.company}</td>
                  <td className="pr-4">{l.firstName}</td>
                  <td className="pr-4">{l.email}</td>
                  <td className="pr-4">{l.step}</td>
                  <td className="pr-4">{l.status}</td>
                  <td className="pr-4">{l.planned}</td>
                  <td className="pr-4">{l.sent}</td>
                  <td className="pr-4">{l.delivery}</td>
                  <td className="pr-4">{l.reply}{l.replyWords && <div className="mt-1 max-w-xs text-xs text-foreground/60">{l.replyWords}</div>}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {!shown.length && <p className="mt-4 text-foreground/60">Nothing here yet.</p>}
        </div>
      </section>
    </main>
  );
}
