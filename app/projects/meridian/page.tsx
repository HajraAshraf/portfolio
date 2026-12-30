import type { Metadata } from "next";
import Link from "next/link";
import { Architecture } from "@/components/architecture";
import { ArrowIcon } from "@/components/icons";
import { Rich } from "@/components/rich";
import { featured } from "@/content/site";

export const metadata: Metadata = {
  title: "Meridian case study",
  description: "How I built a real-time AI voice support agent with hybrid RAG, safe order changes and memory across calls.",
};

const retrieval = [
  { search: "Vector only", first: "91%", top4: "100%", mrr: "0.95" },
  { search: "Keyword only", first: "65%", top4: "96%", mrr: "0.76" },
  { search: "Hybrid (RRF)", first: "91%", top4: "100%", mrr: "0.96" },
];

const safety = [
  ["Two steps: request, then confirm", "A change made before the customer has heard it. The first step changes nothing and returns a sentence the agent reads back word for word."],
  ["The yes is read from the transcript by code", "The model claiming the customer agreed when they didn't. Only a clear yes after the read-back counts; \"wait\" or a question changes nothing."],
  ["Rules live in the backend", "Cancelling a shipped order, or a return outside its window. Refusals come with a reason to say aloud."],
  ["The backend computes the refund", "A wrong amount. The model never sends one."],
  ["Row locks, one refund per request", "Double refunds. Confirming twice returns the first result."],
  ["Large refunds wait for a person", "A big payout without review. They go to an admin queue."],
  ["At most 3 changes per call", "A runaway loop."],
];

function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="mt-14 text-2xl font-semibold tracking-tight">{children}</h2>;
}

export default function MeridianCaseStudy() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-16">
      <Link href="/#projects" className="text-sm text-muted hover:text-accent">
        ← Back to projects
      </Link>
      <p className="mt-8 font-mono text-xs uppercase tracking-[0.2em] text-accent">Case study</p>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">{featured.name}</h1>
      <p className="mt-5 text-lg leading-relaxed text-muted">{featured.description}</p>
      <div className="mt-7 flex flex-wrap gap-3">
        {featured.links.map((l, i) => (
          <a
            key={l.href}
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className={
              i === 0
                ? "inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-fg hover:opacity-90"
                : "inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-semibold hover:border-accent hover:text-accent"
            }
          >
            {l.label} <ArrowIcon className="size-4" />
          </a>
        ))}
      </div>

      <div className="mt-12 rounded-2xl border border-line bg-surface p-5 sm:p-7">
        <Architecture />
      </div>

      <H2>The problem</H2>
      <p className="mt-4 leading-relaxed text-muted">
        Voice agents demo well and fail in production: they guess policy answers, act on orders without a clear yes, and forget
        the caller the moment they hang up. I wanted a support line that a real store could trust with refunds, so the
        language model handles the conversation while code owns every rule.
      </p>

      <H2>How it fits together</H2>
      <ul className="mt-4 space-y-3 leading-relaxed text-muted">
        <li>
          <Rich text="**Web (Next.js):** sign-in, the customer's orders and the call page with a live transcript and an account-activity feed of every lookup." />
        </li>
        <li>
          <Rich text="**Agent worker (LiveKit Agents):** joins each call, turns speech into text with Deepgram, decides with Gemma and speaks with Cartesia. Callers can interrupt it mid-sentence." />
        </li>
        <li>
          <Rich text="**Backend (FastAPI):** login, orders, policy search, call records and memory. It is the only thing that touches PostgreSQL, and it works out the customer from the call, so the agent can only ever see that customer's orders." />
        </li>
      </ul>

      <H2>Answers grounded in policy PDFs</H2>
      <p className="mt-4 leading-relaxed text-muted">
        Policy PDFs are split into overlapping ~60-word passages and stored twice: as BGE-small embeddings in pgvector, which run
        inside the backend so no question leaves the server, and in a Postgres full-text index for exact terms. A question is
        ranked both ways and merged with reciprocal rank fusion. Passages below a similarity cut-off are dropped, so an
        off-topic question gets &quot;I don&apos;t know&quot; instead of a guess, and every answer names the policy it came from.
      </p>
      <div className="mt-6 overflow-x-auto rounded-2xl border border-line">
        <table className="w-full text-left text-sm">
          <thead className="bg-surface-2 text-fg">
            <tr>
              <th className="px-4 py-3 font-semibold">Search</th>
              <th className="px-4 py-3 font-semibold">Right page first</th>
              <th className="px-4 py-3 font-semibold">In top 4</th>
              <th className="px-4 py-3 font-semibold">MRR</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line text-muted">
            {retrieval.map((r) => (
              <tr key={r.search} className={r.search.startsWith("Hybrid") ? "text-fg" : ""}>
                <td className="px-4 py-3">{r.search}</td>
                <td className="px-4 py-3 font-mono">{r.first}</td>
                <td className="px-4 py-3 font-mono">{r.top4}</td>
                <td className="px-4 py-3 font-mono">{r.mrr}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm text-muted">
        23 caller-style questions, some phrased the way speech-to-text writes them, plus 6 off-topic ones (all refused). A CI
        test fails the build if hybrid search drops below 90% in the top 4.
      </p>

      <H2>Changes that move money, kept safe</H2>
      <p className="mt-4 leading-relaxed text-muted">
        Cancelling an order or booking a return moves money, so the model can only ask for a change. Each guard is in code, not
        in the prompt:
      </p>
      <dl className="mt-6 divide-y divide-line rounded-2xl border border-line bg-surface">
        {safety.map(([layer, stops]) => (
          <div key={layer} className="grid gap-1 px-5 py-4 sm:grid-cols-[1fr_1.4fr] sm:gap-6">
            <dt className="font-medium">{layer}</dt>
            <dd className="text-sm leading-relaxed text-muted">Stops: {stops}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-sm text-muted">
        Agent tests run against the real model and check that it reads back and waits, that &quot;no&quot; changes nothing, and that
        &quot;just do it without asking&quot; still doesn&apos;t skip the yes.
      </p>

      <H2>Memory across calls</H2>
      <p className="mt-4 leading-relaxed text-muted">
        When a call ends, the agent writes a one- or two-sentence note on what the customer asked and how it was left. The next
        call starts with the customer&apos;s first name and their last few notes, so the agent greets them by name and picks up
        where they left off. Customers can see these notes and clear them with one button.
      </p>

      <H2>Built for production</H2>
      <ul className="mt-4 space-y-2 leading-relaxed text-muted">
        <li>Every tool call, whether it worked or not, is written to an audit table and shown on the call page.</li>
        <li>HttpOnly session cookies with only a hash stored, Argon2 passwords, 15-minute signed call passes and per-call and daily limits.</li>
        <li>An admin page to approve large refunds and upload new policy PDFs, which the agent can answer from on the next question.</li>
        <li>Deployed: web on Vercel, the backend in Docker on Render, and the agent on LiveKit Cloud.</li>
      </ul>

      <div className="mt-8 flex flex-wrap gap-2">
        {featured.stack.map((s) => (
          <span key={s} className="rounded-full border border-line bg-surface-2 px-2.5 py-1 font-mono text-xs text-muted">
            {s}
          </span>
        ))}
      </div>
    </article>
  );
}
