# pccc-warehouse

Dự án quản lý kho phòng cháy chữa cháy (PCCC) chạy local.

## Mục tiêu
- Đăng nhập người dùng
- Quản lý vật tư/thiết bị PCCC
- Nhập kho / xuất kho
- Báo cáo sự cố: hư hỏng, thay thế, mất mát
- Dashboard và phân quyền cơ bản

## Chạy local
1. Cài dependency:
	`npm install`
2. Tạo file `.env` từ `.env.example` và điền thông tin SQL Server.
3. Tạo bảng người dùng bằng script `auth-schema.sql`.
4. Chạy server:
	`npm start`
5. Mở ứng dụng tại `http://localhost:3000`

Bạn vẫn có thể mở trực tiếp file [index.html](index.html) để xem giao diện, nhưng chức năng đăng nhập sẽ chỉ hoạt động khi backend Node.js đang chạy.

## Đăng nhập SQL Server
- Bảng xác thực: `dbo.AppUsers`
- Mật khẩu lưu dưới dạng `SHA-256 hex`
- User chỉ xem đúng tầng được cấp quyền và không thấy phần quản lý/báo cáo.
- Script `auth-schema.sql` có sẵn 2 tài khoản mẫu:
	- `admin / admin123`
	- `user_ito / user123`

## Lộ trình triển khai

### GĐ 2: Phân quyền
**B1 - 26/5**
- Phân quyền hệ thống: Login Admin thì hiện menu quản trị, User chỉ hiện Map.
- Đưa ảnh 10 tầng lên web và làm nút chuyển tầng.

**B2 - 30/5**
- Hiển thị sơ đồ 10 tầng dưới dạng ảnh nền trên Canvas.
- Lập trình công cụ vẽ vùng (Polygon) cho các phòng.

### GĐ 3: Map App
**B1 - 2/6**
- Sơ đồ (Canvas API & Fabric.js.): cho phép tự vẽ vùng phòng theo mọi hình dạng.
- Admin có thể kéo thả, đổi chỗ thiết bị trực tiếp trên web.
- Điểm Hotspot tương tác: thiết bị hiển thị đúng vị trí trên bản đồ, click để mở bảng chi tiết báo hỏng hoặc cập nhật lịch bảo trì.
- Làm form báo sự cố khi click vào điểm nóng.

**B2 - 6/6**
- Module báo lỗi: click vào chấm đỏ hiện form báo lỗi và lưu vào SQL thành công.
- Làm chức năng CRUD (Thêm/Sửa/Xóa) thiết bị.

### GĐ 4: Nghiệm thu & Map Editor
**B1 - 9/6**
- Quản lý thiết bị: Admin thêm mới, cập nhật thông tin bình PCCC, hỗ trợ kéo thả để thay đổi vị trí thiết bị trực tiếp trên bản đồ Canvas.
- Số hóa và tùy chỉnh Map: Admin tự đổi màu, đặt tên và chỉnh diện tích phòng ngay trên web. Dữ liệu tự động lưu vào SQL Server.
- Làm chức năng xuất báo cáo Excel.

**B2 - 13/6**
- Báo cáo & Thống kê: xuất file Excel danh sách sự cố.
- Show biểu đồ tròn thống kê tình trạng thiết bị.
- Làm logic tự đổi màu icon theo ngày bảo trì.

### GĐ 5: Nghiệm thu
**B1 - 16/6**
- Cảnh báo thời gian thực: icon tự đổi màu Vàng (sắp hạn), Đỏ (quá hạn/lỗi) trên Map 10 tầng.
- Làm trang nhận việc và nghiệm thu cho thợ.

**B2 - 20/6**
- Demo dự án.
- Đóng gói hoàn thiện dự án.
