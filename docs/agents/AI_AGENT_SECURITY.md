# Kiểm tra bảo mật · 23/12/2026 MYT

**Verified** đọc màn hình Security → Findings của dự án Lovable 7493. Giao diện báo 4 nhóm vấn đề, trong đó 3 Critical. Đây là thông tin từ báo cáo sẵn có. Chưa xác minh quyền hiệu lực của từng vai trò hoặc truy cập thực tế. Không chạy quét mới, không Ignore, không sửa tự động.

| Phát hiện Critical | Bằng chứng hiển thị | Requires Approval trước khi dùng dữ liệu thật |
| --- | --- | --- |
| Some access rules let everyone through | 17 bảng. Có trusted_telegram_handles, caption_partials, caption_lines, angel_memory_settings, cloud_usage_events. Báo cáo phân biệt trường hợp có thể đọc và trường hợp hiện chưa tiếp cận được. | Lập ma trận quyền theo thao tác, GRANT, RLS và phạm vi nhóm/phiên. Ưu tiên dữ liệu phụ đề và bộ nhớ. Không suy ra toàn bộ 17 bảng đều công khai. |
| A rule on conversations only asks whether someone is signed in | Chính sách INSERT “Users can create conversations”. Theo Lovable ứng dụng hiện chưa tiếp cận được luật này. | Xác minh quyền tạo, quan hệ thành viên và người sở hữu. Không suy rộng thành quyền đọc hội thoại. |
| Some file storage rules don't tie files to their owner | 8 quy tắc storage.objects, gồm đọc tài nguyên và cập nhật ảnh thu nhỏ live. | Phân loại nội dung chủ động công khai và thao tác ghi theo chủ sở hữu. Kiểm tra cách ly giữa hai tài khoản trong môi trường được cấp phép. |

Người quản lý cần lưu báo cáo chi tiết, giao người phụ trách dữ liệu rà từng luật, duyệt riêng mọi thay đổi quyền rồi kiểm tra lại trước Phase 2. Chặn kết nối Agent tới dữ liệu liên quan cho đến khi giải quyết hoặc có kết luận được duyệt cho từng phạm vi.

## Biên an toàn hiện tại

- Admin.tsx gọi has_role với user đăng nhập. Lỗi RPC và kết quả false có đường xử lý riêng. Tab chỉ nằm trong shell sau guard. Mã frontend và cấu hình mẫu có thể được đọc từ bundle nên tuyệt đối không lưu bí mật hay quyền thực tại đây.
- Không thêm quyền truy cập production. Không cập nhật auth, user_roles, webhook, RLS, Storage, schema hay cấu hình. Không dùng dữ liệu người thật để thử nghiệm.
- Khi tích hợp, xác minh danh tính trên server cho từng yêu cầu. Không nhận role, ngân sách hoặc quyền từ client, tài liệu, web hay đầu ra model. Cấm tài sản số, seed phrase, ví, thưởng, tự cấp quyền, quản lý tài khoản, gửi hàng loạt, tự deploy và tự sửa prompt. Các thao tác quản trị Telegram vẫn thuộc chính sách cũ.
- Kiểm thử từ chối khi sai nhóm, sai phiên, bị thu hồi quyền, nguồn hết hạn, yêu cầu trùng, chèn lệnh trong transcript, thiếu phê duyệt và dịch vụ quyền lỗi. Không ghi dữ liệu riêng, thông tin xác thực hay transcript vào audit.
