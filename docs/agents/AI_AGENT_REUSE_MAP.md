# Bản đồ tái sử dụng · Existing

Đường dẫn tương đối với supabase/functions/_shared. Các tệp cấp gốc mang tên cũ vẫn có nơi gọi trực tiếp. Giữ chúng khi mở rộng thư mục angel/.

| Thành phần | Bằng chứng và giới hạn khi dùng lại |
| --- | --- |
| angel-core.ts | callAngelCore từ chat, inline và telegram-community. Giữ breaker, định tuyến và chuẩn hoá đầu ra. |
| angel-facts.ts, angel-postprocess.ts | Quy tắc mặc định, angel_persona_settings, pronouns và xử lý văn phong. Không ép persona chat vào phiên dịch. |
| angel-memory.ts | getAngelMemory, scheduleFactExtraction và forgetAngelMemory. angel_memory_settings điều khiển chính sách, angel_user_memory riêng theo chủ thể. Không chia sẻ xuyên người dùng. |
| angel-image.ts | telegram-community dùng generateAngelImageResilient. Tách chi phí ảnh, khách và Agent thử nghiệm không được gọi. |
| angel/models.ts, angel/flags.ts | MODELS và getModel, getFlag đọc angel_feature_flags với cache 60 giây. Không dùng cache cờ để xác nhận quyền. |
| angel/telemetry.ts, track-cloud-usage.ts | logAiEvent và trackAi ghi angel_ai_events ở các đường có gắn đo lường. withUsage theo dõi function qua cloud_usage_events. Không giả định mỗi lời gọi có đủ cả hai. |
| angel/index.ts | Xuất lại router, persona và pipelines. Không thay hàng loạt import cũ. Legacy là cờ provider toàn cục đã nghỉ, không phải toàn bộ angel-core. |
| angel-channel-ingest.ts, angel-youtube-fetch.ts | angel_channel_knowledge và angel_youtube_transcript_cache cần kiểm tra nguồn, phạm vi và hạn sử dụng trước khi truy xuất. Không mặc định công khai. |
| ../angel-web-history | angel_web_chat_history thuộc người dùng. Không nhập lịch sử riêng vào tri thức nhóm. |
| approved-replies.ts, reply-candidates.ts | telegram_approved_replies chỉ dùng bản được duyệt, còn hạn, đúng nhóm và ngôn ngữ. Ứng viên đi qua bản nháp, người duyệt, thu hồi hoặc hết hạn. Không tự duyệt hoặc dùng cache vượt thời điểm thu hồi. |

Đối chiếu [thư viện](../operations/approved-reply-library.md) và [thu thập ứng viên](../operations/reply-candidate-collection.md). **Mock** chỉ lưu tên điểm vào Community và Translator trong registry. Không import client backend, lấy dữ liệu hay ghi telemetry từ demo.
