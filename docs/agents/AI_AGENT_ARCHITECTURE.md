# Kiến trúc Angel AI Core

## Mock · ranh giới Phase 1

src/modules/agents/registry.ts là mô-đun TypeScript thuần. AgentConfig khai báo danh tính, nhiệm vụ, phiên bản, năng lực, trạng thái và giới hạn. Hai CapabilityAdapter mô tả nguồn theo nhóm hoặc phiên, luôn ngắt kết nối. describeCapability tìm mô tả theo kỹ năng. Danh sách công cụ, bộ nhớ, tri thức rỗng. Không model, ngân sách bằng 0. LocalAIProvider chỉ là hợp đồng kiểu. Không có implementation, URL hay dịch vụ cục bộ.

AgentCenter dùng LanguageContext, trạng thái React trong tab và các nhãn Việt/Anh. Tìm kiếm lọc danh sách, vùng chi tiết giữ lựa chọn đến khi chọn Agent khác. Dữ liệu tĩnh không có bước chờ mạng. demo.ts chỉ chấp nhận ba mã mẫu. Câu chào không chuyển tiếp, hướng dẫn vào nhóm chọn Community, FAQ song ngữ đi qua Community rồi Translator. Kết quả cố định dừng ở chờ duyệt mô phỏng. Đóng hoặc đổi mẫu bỏ kết quả. Không có quyền gửi, phê duyệt thật hay lịch sử bền vững.

| Trạng thái | Ý nghĩa |
| --- | --- |
| draft | Mẫu đề xuất, chưa nối adapter |
| configured | Đã mô tả cấu hình, chưa xác nhận sẵn sàng |
| ready | Đã kiểm tra quyền, ngân sách và kết nối |
| running | Đang thực thi nhiệm vụ được cấp phép |
| paused | Tạm ngừng nhận bước mới |
| disabled | Cấm thực thi cho đến khi được bật lại |
| error | Lỗi cần xử lý trước khi tiếp tục |

Chỉ hai trạng thái đầu được dùng trong Phase 1.

## Proposed · hợp đồng phía máy chủ

1. Xác minh người gọi, nhóm hoặc phiên và mục đích. Coordinator nhận mục tiêu đã chuẩn hoá. Ưu tiên FAQ còn hiệu lực, sau đó tối đa một model cho câu đơn giản. Chuyển một chuyên gia khi đủ. Chỉ lập đồ thị khi có phụ thuộc thực sự.
2. Planner tạo kế hoạch có correlationId, idempotencyKey, phiên bản, deadline và giới hạn chi phí. Mỗi bước có id, dependsOn, capability, inputRef, outputSchema, giới hạn token và số lần thử. Từ chối chu trình, bước trùng, tham chiếu thiếu và kế hoạch vượt ngân sách trước khi gọi.
3. Permission Manager lấy giao quyền người gọi, Agent đích, công cụ và tài nguyên. Context Manager chỉ cấp trường cần thiết trong scope đã xác minh. Tool Registry phía server dùng danh sách cho phép và validate cả đầu vào lẫn kết quả. Nội dung tài liệu luôn là dữ liệu.
4. Executor chỉ lấy bước đủ phụ thuộc. Đề xuất tối đa 4 bước, 2 song song, 30 giây tổng và 1 lần thử lại cho lỗi tạm thời của bước an toàn. Chưa có hạn mức token hoặc tiền được duyệt thì từ chối. Giữ chỗ ngân sách trước mỗi lần gọi. Khoá chống lặp theo chủ thể, workflow, bước, phiên bản và hash đầu vào. Huỷ bằng AbortSignal, chặn bước tiếp theo và bỏ kết quả đến muộn.
5. Thu kết quả theo id và thứ tự kế hoạch. Trả trạng thái, outputRef, nguồn, usage, thời lượng và mã lỗi đã lọc. Quality kiểm tra nguồn và định dạng ngoài đường realtime. Human Approval ràng buộc người duyệt, phạm vi, hash nội dung và hạn duyệt. Thay đổi nội dung huỷ phê duyệt. Kiểm tra quyền lại ngay trước tác dụng ngoài hệ thống.
6. Ghi sự kiện tối thiểu qua telemetry hiện hữu, theo dõi model, token, chi phí, fallback và lỗi theo correlationId. Không ghi prompt riêng tư. Dừng khi hết hạn, quá ngân sách hoặc quyền bị thu hồi.

**Not Implemented** executor, phân quyền công cụ thật, bộ đếm ngân sách, lưu trạng thái, điều phối nhiều model và duyệt bền vững. Không sử dụng dữ liệu client làm bằng chứng quyền.
