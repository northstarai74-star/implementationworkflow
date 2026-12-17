import { createFileRoute } from "@tanstack/react-router";
import { BOOKING_EMBED_URL, BOOKING_URL } from "@/lib/site";
import { PageShell } from "@/components/site/PageShell";
import { breadcrumbLd, seoHead } from "@/lib/seo";

const PATH = "/book";
const TITLE = "Book a call | Auredux";
const DESCRIPTION =
  "Pick a time for a short call about automating your enquiries, follow-ups and bookings. The calendar shows times in your own time zone.";

export const Route = createFileRoute("/book")({
  head: () =>
    seoHead({
      path: PATH,
      title: TITLE,
      description: DESCRIPTION,
      jsonLd: [
        breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Book a call", path: PATH },
        ]),
      ],
    }),
  component: Book,
});

function Book() {
  return (
    <PageShell current="Book a call">
      <h1 className="text-4xl font-semibold md:text-6xl">Book a call</h1>
      <p className="mt-6 text-lg">
        Pick a time that suits you. The call takes about 15 minutes and the calendar shows times in your own time zone.
      </p>
      <div className="mt-10 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]">
        <iframe
          title="Book a call with Auredux"
          src={BOOKING_EMBED_URL}
          className="block h-[760px] w-full"
          loading="lazy"
        />
      </div>
      <p className="mt-6 text-sm text-foreground/70">
        If the calendar does not load,{" "}
        <a className="underline" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
          open the booking page here
        </a>
        .
      </p>
    </PageShell>
  );
}
