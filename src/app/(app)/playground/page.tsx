import type { Metadata } from "next";
import { Terminal } from "lucide-react";
import Playground from "@/components/playground/Playground";

export const metadata: Metadata = {
  title: "Code Playground — AlgoVerse",
  description: "Edit and run JavaScript or Python solutions to classic algorithm problems in your browser.",
};

export default function PlaygroundPage() {
  return (
    <div className="px-4 py-10 sm:px-10">
      <div className="mx-auto flex max-w-4xl flex-col gap-6">
        <div className="flex items-center gap-3">
          <span className="glass flex h-11 w-11 items-center justify-center rounded-xl text-cyan">
            <Terminal size={20} aria-hidden />
          </span>
          <div>
            <h1 className="font-mono-data text-2xl font-bold tracking-tight">Code Playground</h1>
            <p className="mt-0.5 text-sm text-text-muted">
              Change the code, press Run and see what it prints. Your code runs in your browser and is never uploaded.
            </p>
          </div>
        </div>
        <Playground />
      </div>
    </div>
  );
}
