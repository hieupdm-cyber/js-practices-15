function showWelcome(user) {
    const name = user.name || "Khách"
    const badge = user.isVip ? "*" : ""
    
    console.log("Chào mừng " + name + " " + badge);
}

// Case 1: Người dùng bình thường
showWelcome({ name: "Hiếu", isVip: false });

// Case 2: Người dùng VIP
showWelcome({ name: "Hiếu", isVip: true });

// Case 3: Không có tên
showWelcome({ isVip: true });

// Case 4: Tên là chuỗi rỗng
showWelcome({ name: "", isVip: false });

// Case 5: Tên là null
showWelcome({ name: null, isVip: true });

// Case 6: Tên là số 0
showWelcome({ name: 0, isVip: false });

// Case 7: isVip là chuỗi "true"
showWelcome({ name: "An", isVip: "true" });

// Case 8: isVip là số 0
showWelcome({ name: "Bình", isVip: 0 });

// Case 9: isVip không được truyền vào
showWelcome({ name: "Lan" });

// Case 10: Object rỗng
showWelcome({});

// 1. Tại sao dùng && giúp tránh lỗi Cannot read property of undefined?
   
//    Vì && có cơ chế short-circuit. Nếu vế trái là null hoặc undefined (falsy), JavaScript dừng lại và không thực hiện truy cập thuộc tính ở vế phải.
   
//    Ví dụ:
//    user && user.profile
   
   
//    Nếu user không tồn tại, JavaScript không tiếp tục truy cập user.profile, tránh lỗi.
// 2. Nếu vế trái của || là số 0, kết quả ra sao? Có gây lỗi logic không?
   
//    0 là giá trị Falsy, nên || trả về giá trị ở vế phải.
//    const quantity = 0 || 10;
//    console.log(quantity); // 10
   
   
//    Có thể gây lỗi logic nếu 0 là giá trị hợp lệ, ví dụ số lượng hàng tồn kho bằng 0.
   
//    Khi đó nên dùng ??:
//    const quantity = 0 ?? 10;
//    console.log(quantity); // 0
   
   
//    Ghi nhớ: && giúp kiểm tra điều kiện trước khi truy cập; || kiểm tra Falsy; ?? chỉ kiểm tra null và undefined.