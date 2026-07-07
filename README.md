# Hồ sơ xử lý

Web quản trị đơn giản: đăng nhập bằng tài khoản trong `acc.txt`, sau khi đăng nhập vào tab
**Hồ sơ xử lý** để nhập tên, CCCD, chọn tội danh theo mức độ và sao chép nội dung để gửi Discord.

## Chạy thử ở máy local

```
npm install
npm start
```

Sau đó mở `http://localhost:3000`.

## Quản lý tài khoản (`acc.txt`)

Mỗi tài khoản gồm 2 dòng: dòng 1 là tên đăng nhập, dòng 2 là mật khẩu.
Giữa 2 tài khoản cách nhau **1 dòng trống**. Ví dụ có 2 acc:

```
admin
123

admin2
456
```

Muốn thêm acc mới thì chỉ cần thêm vào cuối file `acc.txt` theo đúng định dạng trên, không cần sửa code.

## Đưa code lên GitHub

```
git init
git add .
git commit -m "Init ho so xu ly"
git branch -M main
git remote add origin https://github.com/<ten-user>/<ten-repo>.git
git push -u origin main
```

## Deploy lên Render

1. Vào https://render.com, chọn **New +** → **Web Service**.
2. Kết nối repo GitHub vừa tạo.
3. Cấu hình:
   - **Build command**: `npm install`
   - **Start command**: `npm start`
   - **Environment**: Node
4. Bấm **Create Web Service**, đợi build xong là có link web public.

Lưu ý: mỗi lần sửa `acc.txt` trên GitHub và push lên, Render sẽ tự deploy lại bản mới.
