# Lộ trình và điều kiện chuyển giai đoạn

| Giai đoạn | Sản phẩm | Điều kiện |
| --- | --- | --- |
| 0 · Existing | Bản đồ mã nguồn và ba phát hiện nghiêm trọng | Phân biệt kiểm tra mã, báo cáo Lovable và hành vi live |
| 1 · Mock | Registry, hai adapter mô tả, Coordinator và bảy mẫu nháp, tab admin, mô phỏng | [Nghiệm thu](AI_AGENT_PHASE1_ACCEPTANCE.md) và duyệt thủ công |
| 2 · Requires Approval | Nối từng năng lực phía server sau cờ mặc định tắt | Hoàn tất đánh giá quyền, duyệt riêng webhook/bot nếu cần, kiểm thử staging. So sánh đường cũ, tỷ lệ lỗi, chi phí, độ trễ và thứ tự caption. Tắt cờ để quay về đường cũ khi có sai lệch. |
| 3 · Proposed | Planner, executor, giới hạn, duyệt và nhật ký | Kiểm chứng huỷ, chạy trùng, timeout, cách ly và ngưỡng chi phí trước khi mở rộng |
| 4 · Proposed | Agent Studio, Learning Center và Builder | Phản hồi → phân loại lỗi → đề xuất kỹ năng, FAQ hoặc prompt → bản nháp có phiên bản → so sánh bộ test → người duyệt → kích hoạt có kiểm soát. Lưu bản đã duyệt trước để rollback. Cấm tự kích hoạt hay tăng quyền. |
| 5 · Proposed | FUN ID, FUN CORE API, Local AI | Chỉ dùng tài liệu thật và môi trường đã duyệt. Không cài model hoặc bật gói phí tự động. |

**Not Implemented** quản lý task thật, Activity Logs, Model Usage theo Agent, Approval Center, học tự động, xuất bản và chia sẻ dữ liệu giữa dịch vụ. Mở rộng các tab vận hành hiện có khi được duyệt. Nếu cần lưu trữ mới, chỉ đề xuất schema, GRANT và RLS để chủ dự án xem xét. Không thêm Edge Function khi chưa giải quyết giới hạn triển khai.
