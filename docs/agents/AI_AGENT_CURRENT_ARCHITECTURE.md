# Phase 0 · Kiến trúc hiện tại

**Existing · kiểm tra mã nguồn ngày 23/12/2026 MYT.** HEAD và refs/heads/main cùng ở 2c1eadf703043afaa680dbb70c0def64363fd0af. React 18, Vite 5, Tailwind, TypeScript, Bun và Edge Functions Deno. Đối chiếu hướng dẫn CODEX_SETUP, APP_KEY_AUTH và ANGEL_PROMPT_MAP trong docs/internal với các điểm vào dưới supabase/functions. Kho có 126 đường dẫn dạng functions/*/index.ts khi đếm cả thư mục nội bộ. Đây là kiểm kê tệp. Số function đã triển khai chưa xác minh. Áp dụng trần 100 trong AGENTS.md.

## Telegram

telegram-community-webhook/index.ts nhận cập nhật, tách tin riêng và nhóm. Giữ xác thực webhook, điều kiện kích hoạt, kiểm duyệt, giới hạn tần suất và quyền theo nhóm trước mọi đề xuất tích hợp. resolveGroupReplyLanguage dùng reply_language của nhóm. canUseApprovedLibrary lọc loại tin, ngữ cảnh trích dẫn, ảnh, yêu cầu công cụ và dịch. findApprovedReply đọc mới theo nhóm và ngôn ngữ. Khoá cache AI có chatId, phiên bản tri thức, provider và ngữ cảnh. Không dùng kết quả của nhóm khác.

Đường AI dùng _shared/telegram-community.ts và các mô-đun Angel. Khi dịch vụ gặp lỗi, nhánh xử lý có phản hồi cũ đủ điều kiện hoặc thông báo theo lỗi 429, 402 và trạng thái bận. Giữ chính sách xưng hô sau xử lý. Không dùng bot 2FA làm kênh điều phối. Không thêm webhook, polling hay quyền kiểm duyệt.

## Web và chat

angel-chat/index.ts tách khách trước luồng đăng nhập. Khách trên trang phụ đề dùng kiểm tra định danh, hạn mức theo khách và IP, chỉ văn bản qua Gateway. Lịch sử khách ở client. Nhánh đăng nhập kiểm tra getUser và có ngữ cảnh, bộ nhớ theo chính sách. src/modules/chat/hooks/useAngelInline.ts gọi angel-inline, có getUser, quy tắc từ angel-facts và callAngelCore. Không suy diễn rằng mọi kênh dùng cùng một pipeline. APP_KEY_AUTH mô tả xác thực giữa dịch vụ, không cấp quyền người dùng cho giao diện.

## Phiên dịch

- Lệnh Telegram dùng caption-operators.ts và cấu hình cộng đồng hiện hành. Giữ ưu tiên phiên do người ra lệnh tạo, rồi mới xét quyền vận hành. angel-caption quản lý phiên, tích hợp Recall, dịch và kết thúc. Giữ xử lý sự kiện kết thúc có điều kiện, phục hồi và tóm tắt hiện hữu.
- src/pages/CaptionsPage.tsx hiển thị partial và final, theo dõi Realtime, kết nối lại, polling tăng dần mỗi 4 giây, bắt kịp khi trở lại tab và dọn listener. Giữ thứ tự người nói. Không đặt Agent vào đường từng dòng.
- McScriptPanel.tsx gọi angel-caption?action=mc-script theo thao tác người dùng. Biên tập Việt, người dùng rà soát, dịch sang Anh. mc-script.ts kiểm tra getUser và hạn mức phút/ngày. Tài liệu translator-two-modes ghi trạng thái chưa merge tại thời điểm soạn, nhưng mã này đã có trong main. Chưa xác nhận phiên live.
- **Proposed** xử lý sau họp qua yêu cầu riêng, xác minh quyền transcript và đồng thuận, giới hạn trường gửi đi, trả bản nháp song ngữ để duyệt. Không tự ghi âm, đồng bộ tri thức hay lưu bộ nhớ.

## Provider và vận hành

angel-core.ts có nhánh FUN Core và Lovable. Phân biệt với ai-provider.ts áp dụng theo nhãn cho ai-gateway-retry.ts. Hai tài liệu ai-provider-per-service-migration và acceptance mô tả ba cờ. Mã hiện tại có thêm rewrite.

| Nhãn | Cờ |
| --- | --- |
| caption-translate | ai.provider.caption |
| describeImage | ai.provider.vision |
| ocr | ai.provider.ocr |
| group-rewrite | ai.provider.rewrite |

Nhãn ngoài danh sách giữ Gateway trong resolver này. Cờ thiếu hoặc đọc lỗi trở về Lovable. Gemini trực tiếp phụ thuộc ánh xạ model đã kiểm chứng. Thiếu cấu hình, không ánh xạ được hoặc gọi trực tiếp thất bại có đường về Gateway. Không dùng cờ ai.provider cũ để ép toàn hệ thống. Không đọc giá trị production. Đối chiếu thêm ai-provider-phase2-step0 trước khi thử model mới.
