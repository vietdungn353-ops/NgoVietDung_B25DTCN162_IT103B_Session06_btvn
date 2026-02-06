let attempts = 0;
let isAuthenticated = false;
const ADMIN_USER = "admin";
const ADMIN_PASS = "12345";

while (attempts < 3) {
  const user = prompt("Tên đăng nhập:");
  const pass = prompt("Mật khẩu:");

  if (user === ADMIN_USER && pass === ADMIN_PASS) {
    alert("Đăng nhập thành công!");
    isAuthenticated = true;
    break;
  } else {
    attempts++;
    alert(`Sai thông tin! Còn ${3 - attempts} lần thử.`);
  }
}

if (!isAuthenticated) {
  alert("Tài khoản đã bị khóa!");
} else {
  let libraries = ["Toán", "Văn", "Anh"];
  let choice;

  do {
    const menu = `
1. Nhập thêm lô sách mới
2. Hiển thị danh sách sách
3. Tìm kiếm sách
4. Cập nhật tên sách
5. Đảo ngược thứ tự kệ sách
6. Nhập kho từ nguồn khác
7. Thoát
Chọn (1-7):
`;
    choice = Number(prompt(menu));

    switch (choice) {
      case 1: {
        const input = prompt("Nhập danh sách tên sách (cách nhau bởi dấu phẩy):");
        if (input) {
          const newBooks = input
            .split(",")
            .map(b => b.trim())
            .filter(b => b !== "");
          libraries.push(...newBooks);
          alert(`Đã thêm ${newBooks.length} sách.`);
        }
        break;
      }

      case 2:
        console.clear();
        if (libraries.length === 0) {
          console.log("Thư viện trống.");
        } else {
          libraries.forEach((b, i) => console.log(`${i + 1}. ${b}`));
        }
        alert("Xem console (F12).");
        break;

      case 3: {
        const search = prompt("Nhập tên sách cần tìm:");
        if (!search) break;
        const index = libraries.findIndex(
          b => b.toLowerCase() === search.trim().toLowerCase()
        );
        index !== -1
          ? alert(`Tìm thấy ở vị trí ${index + 1}.`)
          : alert("Không tìm thấy.");
        break;
      }

      case 4: {
        const oldName = prompt("Nhập tên sách cần sửa:");
        if (!oldName) break;
        const index = libraries.findIndex(
          b => b.toLowerCase() === oldName.trim().toLowerCase()
        );
        if (index !== -1) {
          const newName = prompt("Nhập tên mới:");
          if (newName) {
            libraries[index] = newName.trim();
            alert("Cập nhật thành công!");
          }
        } else {
          alert("Sách không tồn tại.");
        }
        break;
      }

      case 5:
        libraries.reverse();
        console.clear();
        for (const i in libraries) {
          console.log(`${Number(i) + 1}. ${libraries[i]}`);
        }
        alert("Đã đảo kệ sách.");
        break;

      case 6:
        libraries = libraries.concat(["Sách Kỹ Năng", "Truyện Tranh"]);
        alert("Đã nhập kho.");
        break;

      case 7:
        alert("Hẹn gặp lại!");
        break;

      default:
        alert("Lựa chọn không hợp lệ!");
    }
  } while (choice !== 7);
}
