// Descriptions only. No credentials, runtime callbacks or grants belong here.
export type AgentStatus = "draft" | "configured" | "ready" | "running" | "paused" | "disabled" | "error";
type Copy = readonly [vi: string, en: string];

export const capabilities = {
  faq: ["FAQ theo nhóm", "Group FAQ"],
  onboarding: ["Hướng dẫn thành viên", "Onboarding"],
  moderation: ["Nhận diện spam và lừa đảo", "Spam and scam detection"],
  translate: ["Dịch Anh ↔ Việt", "English ↔ Vietnamese"],
  live: ["Phụ đề trực tiếp", "Live captions"],
  mc: ["Bản MC đọc lại", "MC script"],
  plan: ["Lập kế hoạch", "Planning"],
  study: ["Nghiên cứu Urantia", "Urantia study"],
  report: ["Tổng hợp quyết định", "Decision summary"],
  meditation: ["Lời dẫn thiền", "Guided meditation"],
  media: ["Kịch bản hình ảnh", "Storyboards"],
  development: ["Thiết kế kiểm thử", "Test design"],
  review: ["Đối chiếu nguồn", "Source review"],
  builder: ["Soạn cấu hình", "Configuration drafts"],
} as const satisfies Record<string, Copy>;

export type Capability = keyof typeof capabilities;
export interface AgentConfig {
  id: string;
  name: string;
  description: Copy;
  creator: string;
  role: "specialist" | "coordinator" | "reviewer" | "builder";
  mission: Copy;
  capabilities: readonly Capability[];
  allowedTools: readonly never[];
  modelPreference: null;
  knowledgeScopes: readonly never[];
  memoryScopes: readonly never[];
  costBudget: 0;
  maxSteps: number;
  timeoutMs: number;
  approvalPolicy: "human-review";
  status: AgentStatus;
  version: string;
}

export interface LocalAIProvider {
  generate(input: { text: string; maxTokens: number }, signal: AbortSignal):
    Promise<{ text: string; tokensUsed: number }>;
}

export interface CapabilityAdapter {
  id: string;
  source: string;
  scope: "group" | "session";
  capabilities: readonly Capability[];
  connected: false;
}

export const adapters = [
  { id: "community", source: "telegram-community-webhook", scope: "group",
    capabilities: ["faq", "onboarding", "moderation"], connected: false },
  { id: "translator", source: "angel-caption", scope: "session",
    capabilities: ["translate", "live", "mc"], connected: false },
] as const satisfies readonly CapabilityAdapter[];

const sandbox = {
  creator: "FUN Profile", version: "0.1.0", allowedTools: [], modelPreference: null,
  knowledgeScopes: [], memoryScopes: [], costBudget: 0, maxSteps: 2, timeoutMs: 1000,
  approvalPolicy: "human-review", status: "draft", role: "specialist",
} as const;

function draft(id: string, name: string, capability: Capability, mission: Copy,
  role: AgentConfig["role"] = "specialist"): AgentConfig {
  return { ...sandbox, id, name, description: capabilities[capability], role, mission, capabilities: [capability] };
}

export const agents: readonly AgentConfig[] = [
  { ...sandbox, id: adapters[0].id, name: "FUN Community Agent", status: "configured",
    description: ["Cộng đồng Telegram", "Telegram community"], capabilities: adapters[0].capabilities,
    mission: ["Hỗ trợ @fun_rich_community theo quy tắc, ngôn ngữ và câu trả lời đã duyệt của từng nhóm.",
      "Support @fun_rich_community using each group’s rules, language and approved replies."] },
  { ...sandbox, id: adapters[1].id, name: "Angel Translator Agent", status: "configured",
    description: ["Phiên dịch Zoom", "Zoom interpretation"], capabilities: adapters[1].capabilities,
    mission: ["Giữ tên riêng, thuật ngữ và thứ tự người nói trong từng phiên.",
      "Preserve names, terminology and speaker order within each session."] },
  draft("coordinator", "Angel Quang Vũ AI – Coordinator", "plan",
    ["Chọn cách xử lý, tổng hợp kết quả và trình duyệt.", "Route requests, collect results and request approval."], "coordinator"),
  draft("urantia", "Urantia Study Agent", "study",
    ["Phân biệt trích dẫn, tóm tắt và diễn giải khi soạn câu hỏi song ngữ.", "Separate quotes, summaries and commentary in bilingual study questions."]),
  draft("report", "Report Agent", "report",
    ["Soạn báo cáo và việc cần làm từ tài liệu được phép.", "Draft reports and tasks from authorized material."]),
  draft("meditation", "Meditation Agent", "meditation",
    ["Soạn bài thiền song ngữ.", "Write bilingual meditations."]),
  draft("media", "Media Agent", "media",
    ["Đề xuất hình ảnh, video và nhạc.", "Propose visual, video and music prompts."]),
  draft("developer", "Developer Agent", "development",
    ["Phân tích yêu cầu và soạn hướng dẫn cho Codex.", "Analyze requirements and draft Codex instructions."]),
  draft("quality", "Quality Agent", "review",
    ["Đánh giá kết quả và đề xuất chỉnh sửa.", "Evaluate output and suggest corrections."], "reviewer"),
  draft("builder", "Agent Builder", "builder",
    ["Trình duyệt nhiệm vụ, quyền và ca kiểm thử.", "Submit missions, permissions and tests for review."], "builder"),
];

export function describeCapability(capability: Capability) {
  return adapters.find(adapter => adapter.capabilities.some(item => item === capability));
}
