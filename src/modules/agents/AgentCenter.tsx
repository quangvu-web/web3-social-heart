import { useState } from "react";
import { Bot, Languages, Network, Play } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { Button } from "@/components/ui/button";
import { adapters, agents, capabilities } from "./registry";
import { scenarios, simulate, type Scenario } from "./demo";

export default function AgentCenter() {
  const { language } = useLanguage();
  const i = language === "en" ? 1 : 0;
  const t = (vi: string, en: string) => i ? en : vi;
  const [selected, select] = useState(agents[0]);
  const [query, search] = useState("");
  const [scenario, choose] = useState<Scenario>("workflow");
  const [demo, show] = useState<ReturnType<typeof simulate>>();
  const [failed, fail] = useState(false);
  const adapter = adapters.find(a => a.id === selected.id);
  const filtered = agents.filter(a => [a.name, a.description[i], ...a.capabilities.map(c => capabilities[c][i])]
    .join(" ").toLowerCase().includes(query.trim().toLowerCase()));

  function run() {
    fail(false);
    try {
      show(simulate(scenario));
    } catch {
      show(undefined);
      fail(true);
    }
  }

  return (
    <section className="space-y-5 text-foreground" aria-labelledby="agent-heading">
      <header className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          {t("Thử nghiệm cục bộ", "Local sandbox")} · FUN Profile
        </p>
        <h2 id="agent-heading" className="text-2xl font-semibold">Angel AI Agent Center</h2>
        <p className="text-sm text-muted-foreground">
          {t("Các cấu hình chưa kết nối hệ thống thật. Mô phỏng chỉ dùng nội dung mẫu, không gọi API.",
            "Configurations are offline. Simulations use fixtures only and make no API calls.")}
        </p>
      </header>
      <div className="grid gap-4 xl:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <div className="min-w-0 space-y-3">
          <label className="block text-sm font-medium">
            {t("Danh sách Agent", "Agent registry")} ({filtered.length}/{agents.length})
            <input type="search" className="mt-2 w-full rounded-lg border bg-background p-3"
              placeholder={t("Tìm tên hoặc kỹ năng", "Search names or skills")}
              value={query} onChange={e => search(e.target.value)} />
          </label>
          <div className="max-h-80 space-y-1 overflow-y-auto p-1">
            {filtered.map(a => {
              const Icon = a.id === "translator" ? Languages : a.id === "community" ? Bot : Network;
              return <button key={a.id} type="button" aria-pressed={selected.id === a.id} onClick={() => select(a)}
                className="flex w-full items-center gap-3 rounded-xl border border-transparent p-3 text-left hover:bg-muted aria-pressed:border-gold aria-pressed:bg-gold/10">
                <Icon className="size-5 shrink-0" aria-hidden />
                <span className="text-sm font-medium">{a.name}
                  <span className="block text-xs text-muted-foreground">{a.description[i]} · {a.status === "draft" ? t("Bản nháp", "Draft") : t("Đã cấu hình mẫu", "Configured sample")}</span>
                </span>
              </button>;
            })}
            {!filtered.length && <p role="status">{t("Không tìm thấy Agent.", "No matching agents.")}</p>}
          </div>
        </div>
        <article className="min-w-0 space-y-4 rounded-2xl border bg-card p-5 text-card-foreground" aria-live="polite">
          <p className="text-sm text-muted-foreground">{selected.description[i]} · v{selected.version}</p>
          <h3 className="text-xl font-semibold">{selected.name}</h3>
          <p>{selected.mission[i]}</p>
          <ul className="flex flex-wrap gap-2">
            {selected.capabilities.map(c => <li className="rounded-full bg-muted px-3 py-1 text-sm" key={c}>{capabilities[c][i]}</li>)}
          </ul>
          <dl className="space-y-1 border-t pt-4 text-sm">
            <dt className="text-muted-foreground">{t("Nguồn tham chiếu", "Reference")}</dt>
            <dd className="break-words">{adapter?.source ?? t("Bản nháp chưa kết nối", "Unconnected draft")}</dd>
            <dt className="pt-2 text-muted-foreground">{t("Quyền và chi phí", "Access and cost")}</dt>
            <dd>{t("Không có công cụ, bộ nhớ hay ngân sách API. Kết quả cần người duyệt.",
              "No tools, memory or API budget. Human review required.")}</dd>
          </dl>
        </article>
      </div>
      <section className="space-y-4 rounded-2xl border bg-card p-5 text-card-foreground">
        <h3 className="font-semibold">{t("Mô phỏng quy trình", "Workflow simulation")}</h3>
        <div className="flex flex-wrap gap-2">
          <select className="min-w-0 rounded-lg border bg-background px-3 py-2 text-sm"
            aria-label={t("Tình huống", "Scenario")} value={scenario}
            onChange={e => { choose(e.target.value as Scenario); show(undefined); fail(false); }}>
            {Object.entries(scenarios).map(([id, label]) => <option key={id} value={id}>{label[i]}</option>)}
          </select>
          <Button type="button" onClick={run}><Play className="mr-2 size-4" />{t("Chạy thử", "Simulate")}</Button>
        </div>
        {failed && <p role="alert">{t("Không thể chạy mẫu.", "Simulation unavailable.")}</p>}
        {demo && <div role="status" className="space-y-2 rounded-xl bg-muted p-4 text-sm">
          <p>{["Coordinator", ...demo.steps.map(s => agents.find(a => a.id === s.agent)?.name), t("Chờ duyệt mẫu", "Mock review")].join(" → ")}</p>
          <blockquote className="border-l-2 border-gold pl-3">{demo.output}</blockquote>
          <Button type="button" variant="outline" onClick={() => show(undefined)}>{t("Đóng bản nháp", "Dismiss draft")}</Button>
        </div>}
      </section>
    </section>
  );
}
