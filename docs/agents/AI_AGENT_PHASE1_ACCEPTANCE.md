# Nghiệm thu Phase 1 · 23/12/2026 MYT

## Verified · cục bộ

- Base 2c1eadf. bun install --frozen-lockfile không đổi dependency. Bản gốc bun test src qua 89 bài và bun run build thành công.
- Sau thay đổi, bun test src qua 94 bài trên 21 tệp. Năm bài mới kiểm tra registry, ba cách chọn đường, bản nháp song ngữ, huỷ và đầu vào lạ, tương tác lọc/chọn/chạy/đổi mẫu bằng React test renderer. Bài điều hướng xác nhận 33 tab không trùng.
- bunx --no-install eslint src/modules/agents và kiểm tra TypeScript strict riêng registry.ts, demo.ts thành công. Không đổi module backend nên không phát sinh kiểm thử Deno.
- bun run build thành công sau thay đổi. Đã hoàn nguyên hai tệp phiên bản tự sinh.
- bunx --no-install tsc --noEmit -p tsconfig.app.json trả mã 2 cả trước và sau. cmp xác nhận hai log giống từng byte. Lỗi duy nhất tại src/modules/wallet/services/swapAsset.ts(102,46), TS2322, “The types of 'fees.baseFeeMultiplier' are incompatible between these types.” Giữ nguyên wallet ngoài phạm vi.
- Không dùng kết quả trên để xác nhận tình trạng dịch vụ, chính sách dữ liệu, độ trễ phụ đề hoặc kết nối production.

## Kiểm tra thủ công trên preview được phép

1. Mở /admin?tab=agent-center bằng phiên quản trị. Kiểm tra sidebar desktop và Sheet mobile, chuyển tab và quay lại bằng liên kết. Xác nhận phiên thường không được vào và khi RPC lỗi vẫn có thông báo riêng. Không thử Google OAuth trong iframe.
2. Xem nhãn thử nghiệm, hai cấu hình chưa kết nối và tám bản nháp. Đổi ngôn ngữ Việt/Anh. Tìm tên, tìm kỹ năng và tìm chuỗi không có kết quả. Thử bàn phím và chiều rộng 360 px.
3. Chạy ba tình huống. Kiểm tra số bước chuyên gia lần lượt là 0, 1, 2. Bản song ngữ phải dừng chờ duyệt. Đổi mẫu hoặc đóng không lưu kết quả. Kiểm tra Network không có yêu cầu Agent, Telegram, Zoom hoặc model từ các nút này.
4. Trước Phase 2, đo lại caption trong môi trường được phép, kiểm tra hai chế độ, thứ tự, partial, final, mất mạng, quay lại tab và quyền operator. Xác minh các tình huống FAQ theo nhóm, hết hạn và thu hồi. Đối chiếu [ba phát hiện bảo mật](AI_AGENT_SECURITY.md).

**Requires Approval** chưa duyệt merge, kết nối runtime, thay đổi chính sách hay deploy. Nếu loại bỏ bản thử nghiệm, hoàn tác commit trên nhánh mới qua review. Không cần khôi phục dữ liệu.
