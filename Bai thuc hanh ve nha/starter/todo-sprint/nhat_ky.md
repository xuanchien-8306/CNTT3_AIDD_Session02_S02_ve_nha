# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | `525ecaf` | Duyệt (Agent) | `src/filters.js` | tests 14, pass 7, fail 7 | Giữ | Diff chỉ thêm thân hàm trong `src/filters.js`; 3 test phần A qua; thử `' Done '` ra T3, status không hợp lệ ra 6 việc, mảng kết quả mới và danh sách gốc giữ nguyên |
| 2 | B | `0fc23b1` | Duyệt (Agent) | `src/report.js` | tests 14, pass 9, fail 5 | Sửa | 2 test phần B lần đầu đã qua và diff chỉ trong `src/report.js`; phát hiện triển khai còn có đường parse due không thuần YYYY-MM-DD nên gửi lượt sửa |
| 3 | B | `0fc23b1` | Duyệt (Agent) | `src/report.js` | tests 14, pass 9, fail 5 | Giữ | Diff lượt sửa chỉ thay thân hàm trong `src/report.js`; 2 test phần B qua; thử due đúng định dạng, ngày hôm nay, chuỗi thời gian và ngày không hợp lệ; invalid `now` ném đúng thông báo |
| 4 | C | `2a47437` | Duyệt (Agent) | `src/tasks.js` | tests 14, pass 12, fail 2 | Giữ | Diff chỉ thay thân hàm trong `src/tasks.js`; 3 test phần C qua; thử title rỗng, title 61 ký tự, ID T9, danh sách gốc không đổi và danh sách kết quả mới |
| - | D | `9e1969b` | Không dùng agent | Không dùng agent (tôi tự viết `src/tabs.js`) | tests 14, pass 14, fail 0 | Giữ | Người học tự viết và kiểm tra phần D; `npm test` cho kết quả 14 test, 14 pass, 0 fail |

## Yêu cầu đã gửi

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.

### Lượt 1
LÀM DUY NHẤT PHẦN A TRONG THƯ MỤC `C:\Users\Admin\Documents\ADV-K24\S02_ve_nha\Bai thuc hanh ve nha\starter\todo-sprint`.

Chỉ được sửa `src/filters.js`. Không sửa tệp khác, không sửa test, `package.json`, `src/render.js`, `src/app.js`, không cài package, không commit.

Thực hiện hàm `filterByStatus(tasks, status)` theo đúng yêu cầu:
- `all`: trả tất cả công việc.
- `active`: trả công việc chưa hoàn thành.
- `done`: trả công việc đã hoàn thành.
- Chuẩn hóa status bằng trim và lowercase.
- Status không hợp lệ, null, undefined, số hoặc không truyền: trả tất cả.
- Một công việc chỉ hoàn thành khi `done === true`.
- Luôn trả mảng mới.
- Không thay đổi mảng gốc.
- Giữ nguyên thứ tự công việc.

Sử dụng JavaScript thuần, đọc mã hiện có rồi sửa đúng phạm vi. Sau khi sửa, trả về: tóm tắt thay đổi và danh sách tệp thực tế đã sửa.

### Lượt 2
LÀM DUY NHẤT PHẦN B TRONG THƯ MỤC `C:\Users\Admin\Documents\ADV-K24\S02_ve_nha\Bai thuc hanh ve nha\starter\todo-sprint`.

Chỉ được sửa `src/report.js`. Không sửa tệp khác, không sửa test, `package.json`, `src/render.js`, `src/app.js`, không cài package, không commit.

Thực hiện hàm `countOverdueByAssignee(tasks, now)` theo đúng yêu cầu:
- Chỉ đếm công việc chưa hoàn thành (`done !== true`).
- Công việc phải có hạn và hạn phải trước ngày hiện tại theo giờ máy.
- Hạn đúng ngày hôm nay không tính quá hạn.
- Không tính due null, chuỗi rỗng hoặc không có trường due.
- Tên người phụ trách phải trim.
- Không có tên hoặc tên rỗng thì dùng `'Chưa giao'`.
- Chỉ xuất hiện người có ít nhất một công việc quá hạn.
- Không có ai quá hạn thì trả `{}`.
- Sử dụng đúng thời điểm `now`.
- Kết quả phải đúng ở các múi giờ khác nhau.
- `now` không hợp lệ phải ném Error với chính xác thông báo: `Thời điểm không hợp lệ`.
- Không được sử dụng cách chuyển đổi ngày giờ gây sai lệch múi giờ.

Sử dụng JavaScript thuần. Sau khi sửa, trả về: tóm tắt thay đổi và danh sách tệp thực tế đã sửa.

### Lượt 3
Đây là LƯỢT SỬA THỨ 2 CHỈ CHO PHẦN B trong thư mục `C:\Users\Admin\Documents\ADV-K24\S02_ve_nha\Bai thuc hanh ve nha\starter\todo-sprint`.

Chỉ sửa `src/report.js`, không sửa tệp khác, test, `package.json`, `src/app.js` hoặc `src/render.js`, không commit, không cài package.

Sửa hàm `countOverdueByAssignee` để:
- due chỉ được xem là hợp lệ khi là chuỗi đúng định dạng `YYYY-MM-DD` và ngày lịch đó thực sự tồn tại.
- Không parse due bằng `new Date` hoặc bất kỳ chuyển đổi ISO/múi giờ nào.
- So sánh các thành phần năm-tháng-ngày địa phương của `now` với chuỗi due.
- Giữ đúng các quy tắc: `done !== true`, due null/rỗng/thiếu không tính, trim assignee, fallback `'Chưa giao'`, không người quá hạn trả `{}`, `now` không hợp lệ ném Error chính xác `Thời điểm không hợp lệ`.
- Không thay đổi tasks.

Sau khi sửa, trả về diff tóm tắt và các tệp đã sửa.

### Lượt 4
LÀM DUY NHẤT PHẦN C TRONG THƯ MỤC `C:\Users\Admin\Documents\ADV-K24\S02_ve_nha\Bai thuc hanh ve nha\starter\todo-sprint`.

Chỉ được sửa `src/tasks.js`. Không sửa tệp khác, không sửa test, `package.json`, `src/render.js`, `src/app.js`, không cài package, không commit.

Thực hiện hàm `renameTask(list, id, newTitle)`:
- Trả về danh sách mới.
- Tìm công việc theo id.
- Chỉ thay đổi title của công việc được tìm thấy.
- Loại bỏ khoảng trắng đầu và cuối của tiêu đề.
- Giữ nguyên các trường còn lại.
- Giữ nguyên các công việc khác.
- Không sửa danh sách gốc.
Các trường hợp lỗi phải đúng thông báo:
1. `newTitle` không phải chuỗi hoặc rỗng sau trim: `Tiêu đề phải là chuỗi khác rỗng`
2. Tiêu đề dài hơn 60 ký tự sau trim: `Tiêu đề tối đa 60 ký tự`
3. Không tìm thấy id: `Không có việc T9` trong đó T9 là mã thực tế được truyền vào.

Sử dụng JavaScript thuần, đọc mã hiện có rồi sửa đúng phạm vi. Sau khi sửa, trả về: tóm tắt thay đổi và danh sách tệp thực tế đã sửa.

C:\Users\Admin\Documents\ADV-K24\S02_ve_nha\Bai thuc hanh ve nha\starter\todo-sprint\src>git log --oneline
53b8137 (HEAD -> master) Phần D: dòng thẻ lọc
9e1969b Phần C: đổi tên công việc có kiểm tra dữ liệu
2a47437 Phần B: thống kê việc quá hạn theo người phụ trách
0fc23b1 Phần A: lọc công việc theo trạng thái
525ecaf Khởi đầu: nhận tệp phát Session 02
