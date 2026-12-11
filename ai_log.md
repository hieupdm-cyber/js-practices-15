# 1. Sự khác biệt giữa user.name || "Khách" và user.name ?? "Khách" là gì?

Khác biệt nằm ở điều kiện kích hoạt giá trị mặc định:
- || (OR): Dùng giá trị mặc định nếu vế trái là bất kỳ giá trị Falsy nào.
- ?? (Nullish Coalescing): Chỉ dùng giá trị mặc định nếu vế trái là null hoặc undefined.
Ví dụ
| user.name | || "Khách" | ?? "Khách" |
|---|---|---|
| "Hiếu" | "Hiếu" | "Hiếu" |
| "" | "Khách" | "" |
| 0 | "Khách" | 0 |
| false | "Khách" | false |
| null | "Khách" | "Khách" |
| undefined | "Khách" | "Khách" |
Góc nhìn Tech Lead
- Dùng || khi muốn loại bỏ cả giá trị rỗng, 0, false.
- Dùng ?? khi chỉ muốn xử lý trường hợp thiếu dữ liệu (null, undefined) và vẫn muốn giữ 0, false, "" là giá trị hợp lệ.
Mẹo nhớ: || kiểm tra Falsy, ?? kiểm tra Nullish.