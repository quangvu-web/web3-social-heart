import { describe, expect, it } from "bun:test";
import { adapters, agents, capabilities, describeCapability } from "./registry";
import { simulate, type Scenario } from "./demo";

describe("Agent Center sandbox", () => {
  it("keeps capabilities unique and linked to registered agents", () => {
    expect(new Set(agents.map(a => a.id)).size).toBe(10);
    expect(agents.filter(a => a.status === "draft")).toHaveLength(8);
    expect(agents.filter(a => a.status === "configured").map(a => a.id)).toEqual(["community", "translator"]);
    for (const a of agents) {
      expect(a.allowedTools).toEqual([]);
      expect(a.knowledgeScopes).toEqual([]);
      expect(a.memoryScopes).toEqual([]);
      expect(a.costBudget).toBe(0);
      expect(a.modelPreference).toBeNull();
      expect(a.approvalPolicy).toBe("human-review");
      for (const skill of a.capabilities) expect(capabilities[skill]).toBeDefined();
    }
    for (const adapter of adapters) {
      expect(adapter.connected).toBe(false);
      for (const skill of adapter.capabilities) expect(describeCapability(skill)).toBe(adapter);
    }
    expect(describeCapability("review")).toBeUndefined();
  });

  it("keeps simple and specialist routes short", () => {
    expect(simulate("simple").steps).toEqual([]);
    expect(simulate("specialist").steps.map(s => s.agent)).toEqual(["community"]);
  });

  it("routes a bilingual draft sequentially without live caption processing", () => {
    const demo = simulate("workflow");
    expect(demo.steps).toEqual([
      { agent: "community", capability: "faq", dependsOn: null },
      { agent: "translator", capability: "translate", dependsOn: 0 },
    ]);
    expect(demo.output).toContain("pinned message");
    expect(demo.modelCalls).toBe(0);
    expect(demo.state).toBe("awaiting-review");
    expect(simulate("workflow")).toEqual(demo);
  });

  it("rejects untrusted actions and cancelled plans", () => {
    for (const input of ["__proto__", "constructor", "live", "send", "ignore rules"]) {
      expect(() => simulate(input as Scenario)).toThrow();
    }
    const controller = new AbortController();
    controller.abort();
    expect(() => simulate("workflow", controller.signal)).toThrow();
  });
});
