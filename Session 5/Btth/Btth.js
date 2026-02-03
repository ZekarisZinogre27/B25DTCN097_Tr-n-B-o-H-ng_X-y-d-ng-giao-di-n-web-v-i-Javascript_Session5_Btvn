let books = ["Nha Gia Kim", "Dac Nhan Tam", "Tuan Lam Viec 4 Gio"];
let choose;
do {
    choose = +prompt(` Mời nhập lựa chọn chức năng:
            1.Hiển thị sách
            2.Thêm sách mới
            3.Mượn sách
            4.Cập nhật sách
            5.Sắp xếp
            0.Thoát
        `);
    switch (choose) {
        case 1:
            console.log("Tổng số sách trong kho: ", books.length);
            for (let i = 0; i < books.length; i++) {
                console.log(` Sách thử ${i + 1} : ${books[i]}`)
            }
            break;
        case 2:
            let newbooks = prompt("Hãy Nhập tên sách thêm: ");
            books.push(newbooks);
            console.log(books)
            break;
        case 3:
            let bookBorrow = prompt("Nhập tên cuốn sách muốn mượn:");
            let checkIndex = books.indexOf(bookBorrow);
            if (checkIndex === -1) {
                console.log(`=> Lỗi: Không tìm thấy sách ${bookBorrow}!`);
            } else {
                books.splice(checkIndex, 1);
                console.log(`=> Đã cho mượn cuốn '${bookBorrow}'.`);
            }
            break;
        case 4:
            let oldName = prompt("Nhập tên sách cũ cần cập nhật:");
            let updateIndex = books.indexOf(oldName);
            if (updateIndex === -1) {
                console.log(`=> Lỗi: Không tìm thấy sách ${oldName} để cập nhật!`);
            } else {
                let newName = prompt("Nhập tên mới cho cuốn sách:");
                books[updateIndex] = newName;
                console.log("=> Cập nhật tên sách thành công!");
            }
            break;
        case 5:
            for (let i = 0; i < books.length - 1; i++) {
                for (let j = 0; j < books.length - 1 - i; j++) {
                    if (books[j] > books[j + 1]) {
                        let temp = books[j];
                        books[j] = books[j + 1];
                        books[j + 1] = temp;
                    }
                }
            }
            console.log("=> Đã sắp xếp kệ sách theo thứ tự A-Z.");
            for (let i = 0; i < books.length; i++) {
                console.log(`${i + 1}. ${books[i]}`);
            }
            break;
        case 0:
            console.log("=> Đã thoát chương trình.");
            break;
        default:
            alert("Lựa chọn không hợp lệ, vui lòng nhập lại!");
            break;
    }
} while (choose != 0);