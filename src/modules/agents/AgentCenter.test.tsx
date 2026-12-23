import { afterEach, expect, test } from "bun:test";
import { act, create } from "react-test-renderer";
import { LanguageProvider } from "@/i18n/LanguageContext";
import AgentCenter from "./AgentCenter";

const originals = Object.getOwnPropertyDescriptors(globalThis);
afterEach(() => {
  for (const key of ["document", "localStorage"]) {
    if (originals[key]) Object.defineProperty(globalThis, key, originals[key]);
    else Reflect.deleteProperty(globalThis, key);
  }
});

test("registry search, selection and simulation stay inside the sandbox", () => {
  Object.defineProperty(globalThis, "localStorage", { configurable: true, value: { getItem: () => "vi" } });
  Object.defineProperty(globalThis, "document", { configurable: true, value: { documentElement: {} } });
  const view = create(<LanguageProvider><AgentCenter /></LanguageProvider>);
  const { root } = view;
  const html = () => JSON.stringify(view.toJSON());
  const search = (value: string) => act(() => root.findByType("input").props.onChange({ target: { value } }));
  expect(html()).toContain("telegram-community-webhook");
  search("Translator");
  act(() => root.findByProps({ "aria-pressed": false }).props.onClick());
  expect(html()).toContain("angel-caption");
  search("unmatched-search");
  expect(root.findAllByProps({ "aria-pressed": true })).toHaveLength(0);
  search("");
  act(() => root.findAllByType("button").at(-1)!.props.onClick());
  expect(html()).toContain("pinned message");
  act(() => root.findByType("select").props.onChange({ target: { value: "simple" } }));
  expect(html()).not.toContain("pinned message");
  act(() => view.unmount());
});
