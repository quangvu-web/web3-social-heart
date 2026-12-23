import { describeCapability, type Capability } from "./registry.ts";

export const scenarios = {
  simple: ["Chào hỏi", "Greeting"],
  specialist: ["Hướng dẫn vào nhóm", "Group onboarding"],
  workflow: ["Soạn FAQ song ngữ", "Bilingual FAQ draft"],
} as const;
export type Scenario = keyof typeof scenarios;

const plans = { simple: [], specialist: ["onboarding"], workflow: ["faq", "translate"] } as const satisfies Record<Scenario, readonly Capability[]>;

export function simulate(scenario: Scenario, signal?: AbortSignal) {
  if (!Object.prototype.hasOwnProperty.call(plans, scenario)) throw new Error("Unknown fixture");
  const steps = plans[scenario].map((capability, index) => {
    const adapter = describeCapability(capability);
    if (!adapter || signal?.aborted) throw new Error("Unavailable step");
    return { agent: adapter.id, capability, dependsOn: index ? index - 1 : null };
  });
  if (signal?.aborted) throw new Error("Cancelled");
  const vi = scenario === "simple" ? "Angel chào bé!" : "Bé xem nội quy ở tin nhắn ghim nhé.";
  const output = scenario === "workflow" ? vi + " / Please see the pinned message for group rules." : vi;
  return { scenario, steps, output, state: "awaiting-review", modelCalls: 0, tokens: 0 } as const;
}
