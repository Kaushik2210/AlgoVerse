import type { Metadata } from "next";
import katex from "katex";
import "katex/dist/katex.min.css";
import { Sigma } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import { PROOFS } from "@/data/complexity-proofs";

export const metadata: Metadata = {
  title: "Complexity Proofs — AlgoVerse",
  description: "Short proofs of the complexity results every interview assumes you know.",
};

/** Rendered on the server, so no KaTeX JavaScript reaches the browser. */
function Equation({ tex }: { tex: string }) {
  return (
    <div
      className="overflow-x-auto py-1"
      dangerouslySetInnerHTML={{ __html: katex.renderToString(tex, { displayMode: true, throwOnError: true }) }}
    />
  );
}

export default function ComplexityPage() {
  return (
    <div className="px-4 py-10 sm:px-10">
      <div className="mx-auto flex max-w-3xl flex-col gap-6">
        <div className="flex items-center gap-3">
          <span className="glass flex h-11 w-11 items-center justify-center rounded-xl text-violet">
            <Sigma size={20} aria-hidden />
          </span>
          <div>
            <h1 className="font-mono-data text-2xl font-bold tracking-tight">Complexity Proofs</h1>
            <p className="mt-0.5 text-sm text-text-muted">
              Why the bounds in the tables are true, one short argument at a time.
            </p>
          </div>
        </div>

        <nav aria-label="Proofs on this page">
          <ul className="flex flex-wrap gap-2">
            {PROOFS.map((p) => (
              <li key={p.id}>
                <a
                  href={`#${p.id}`}
                  className="glass flex min-h-11 items-center rounded-lg px-3 text-xs font-mono-data hover:text-cyan"
                >
                  {p.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {PROOFS.map((proof) => (
          <section key={proof.id} id={proof.id} aria-labelledby={`${proof.id}-title`} className="scroll-mt-20">
            <GlassCard className="flex flex-col gap-3">
              <h2 id={`${proof.id}-title`} className="font-mono-data text-base font-bold">
                {proof.title}
              </h2>
              <Equation tex={proof.claim} />
              <ol className="flex list-decimal flex-col gap-2 pl-5 text-sm">
                {proof.steps.map((step) => (
                  <li key={step.text}>
                    {step.text}
                    {step.math && <Equation tex={step.math} />}
                  </li>
                ))}
              </ol>
              <p className="text-xs font-mono-data uppercase tracking-wide text-text-muted">Therefore</p>
              <Equation tex={proof.conclusion} />
            </GlassCard>
          </section>
        ))}
      </div>
    </div>
  );
}
