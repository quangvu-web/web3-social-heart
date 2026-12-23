# Angel AI trong FUN Profile

Mục tiêu đầu tiên là giúp quản trị viên hiểu năng lực hiện có, thử cách phối hợp và kiểm tra quyền trước khi cho phép một tác vụ thật. Ví dụ, nhóm Telegram cần bản hướng dẫn song ngữ. Community chọn câu trả lời phù hợp với nhóm, Translator dịch văn bản đã được phép chia sẻ, quản trị viên rà soát trước khi gửi. Trong bản thử nghiệm, cả câu hỏi và kết quả đều là ví dụ cố định. Không có bước gửi.

## Cách đọc bộ tài liệu

- **Existing** ghi nhận mã đã có ở main 2c1eadf. Xem [hiện trạng](AI_AGENT_CURRENT_ARCHITECTURE.md) và [bản đồ tái sử dụng](AI_AGENT_REUSE_MAP.md).
- **Verified** gắn với bằng chứng cụ thể trong [nghiệm thu](AI_AGENT_PHASE1_ACCEPTANCE.md). Kiểm thử cục bộ không xác nhận bản đang triển khai.
- **Mock** chỉ dùng dữ liệu mẫu trong trình duyệt.
- **Proposed** là thiết kế các giai đoạn tiếp theo trong [kiến trúc](AI_AGENT_ARCHITECTURE.md).
- **Requires Approval** đánh dấu quyết định cần người quản lý duyệt, đặc biệt là [quyền dữ liệu](AI_AGENT_SECURITY.md).
- **Not Implemented** là chức năng chưa có. Xem [lộ trình](AI_AGENT_ROADMAP.md).

Chất lượng cần đo sau khi có quyền thử nghiệm gồm tỷ lệ câu trả lời được người duyệt chấp nhận, độ trễ phụ đề, số dòng sai thứ tự, chi phí mỗi yêu cầu và số lần từ chối do thiếu quyền. Chưa có số đo Agent thật.
