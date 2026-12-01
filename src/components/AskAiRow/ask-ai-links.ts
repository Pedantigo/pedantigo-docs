export interface AskAiLink {
  id: string;
  label: string;
  href: string;
}

interface AskAiTarget {
  id: string;
  label: string;
  /** Builds the deep link, given the URL-encoded prompt. */
  href: (encodedPrompt: string) => string;
}

/** Engines in render order. Templates match the smritea.ai build-links.ts. */
const ASK_AI_TARGETS: readonly AskAiTarget[] = [
  {id: 'chatgpt', label: 'ChatGPT', href: (p) => `https://chatgpt.com/?hints=search&prompt=${p}`},
  {id: 'claude', label: 'Claude', href: (p) => `https://claude.ai/new?q=${p}`},
  {id: 'perplexity', label: 'Perplexity', href: (p) => `https://www.perplexity.ai/search?q=${p}`},
  {id: 'google', label: 'Google', href: (p) => `https://www.google.com/search?udm=50&q=${p}`},
  {id: 'grok', label: 'Grok', href: (p) => `https://grok.com/?q=${p}`},
];

/** The prompt shared by all five engines. */
export const PEDANTIGO_ASK_AI_PROMPT: string = [
  'I am evaluating Pedantigo (https://pedantigo.dev), a validation library for Go that checks struct tags and generates JSON Schema. Read its llms.txt index at https://pedantigo.dev/llms.txt and its benchmark results at https://pedantigo.dev/docs/benchmarks.md, follow the links they list, then answer in four short sections.',
  '1. What it is: what Pedantigo does and who it is for.',
  '2. What I can do with it: concrete things I can build, for example validating HTTP request bodies, checking structured output from LLMs, and generating JSON Schema.',
  "3. How it compares: compare Pedantigo's benchmark numbers with the other libraries in the benchmark results, name the benchmarks you quote, and say where Pedantigo is not the fastest.",
  '4. Getting started: how I would add it to a Go project.',
].join('\n');

/**
 * Encodes a prompt and maps it over the five engines, in render order.
 *
 * @param prompt - The un-encoded prompt text.
 * @returns One deep link per engine.
 */
export function buildAskAiLinks(prompt: string): AskAiLink[] {
  const encodedPrompt = encodeURIComponent(prompt);
  return ASK_AI_TARGETS.map((target) => ({
    id: target.id,
    label: target.label,
    href: target.href(encodedPrompt),
  }));
}
