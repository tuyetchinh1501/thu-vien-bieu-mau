# 📄 Forms Library — Thư Viện Biểu Mẫu Webapp

> Webapp nội bộ giúp nhân viên tìm và tạo bản sao biểu mẫu chuẩn từ Google Docs. File gốc luôn an toàn 100%.
>
> **Tác giả:** Tuyết Chinh (Chinh Nguyen)
> **Phiên bản:** 2.0
> **Ngày tạo:** 2026-03-14

---

## 🎯 Vấn đề giải quyết

| Pain Point | Hệ quả |
|-----------|--------|
| "Anh/chị ơi cho em xin cái form nghỉ phép..." | Mất thời gian cả 2 bên |
| File gốc qua tay 5-6 người → sai font, lệch dòng | "Tam sao thất bản" |
| Người mới vào không biết form chuẩn ở đâu | Tạo form tự chế, bị trả về |
| File lưu rải rác trên máy mỗi người | Không quản lý được phiên bản |

## 💡 Giải pháp

```
User vào webapp → Tìm kiếm/Lọc → Click "Truy cập"
→ Popup hướng dẫn → Bấm "Tạo bản sao"
→ Google Docs mở /copy → File copy về Drive cá nhân
→ FILE GỐC KHÔNG BỊ THAY ĐỔI ✅
```

## 🚀 Bắt Đầu Từ Đâu? (Step-by-step)

### Bước 1: Tạo biểu mẫu trên Google Docs (Chạy Script 1 lần)

> 📍 File: [`scripts/BatchCreateForms.gs`](scripts/BatchCreateForms.gs)

1. Truy cập [script.google.com](https://script.google.com) → **Dự án mới**
2. Xóa code mặc định, **dán toàn bộ** nội dung file `BatchCreateForms.gs`
3. Chọn hàm `createAllForms` từ dropdown → nhấn **▶ Run**
4. Cấp quyền khi Google hỏi (lần đầu)
5. Mở tab **Execution log** → copy đoạn **JSON** ở cuối

**Kết quả:** 12 file Google Docs được tạo tự động trong folder `Kho_Bieu_Mau_Templates` trên Drive, kèm toàn bộ link và ID.

### Bước 2: Cấu hình dữ liệu cho Webapp

1. Dán JSON từ Bước 1 vào file `src/data/forms.json`
2. Tuỳ chỉnh tên công ty, logo, màu sắc trong `src/style.css`

### Bước 3: Deploy lên Vercel

1. Push code lên **GitHub** (repo mới)
2. Vào [vercel.com](https://vercel.com) → **Import** repo đó
3. Click **Deploy** → Có ngay link website
4. Chia sẻ link cho nhân viên

> Chi tiết: [`guides/deployment-guide.md`](guides/deployment-guide.md)

### Bước 4: Tuỳ chỉnh & Mở rộng

- Thêm biểu mẫu mới → Sửa `forms.json`
- Đổi branding → Sửa `style.css`
- Thêm phòng ban → Sửa filter trong `app.js`

> Chi tiết: [`guides/customization-guide.md`](guides/customization-guide.md)

---

## 📂 Cấu trúc Package

```
forms-library-webapp/
├── README.md                           ← File này
├── src/                                ← Source code webapp
│   ├── index.html                      ← Giao diện chính
│   ├── style.css                       ← Stylesheet
│   ├── app.js                          ← Logic (Search, Filter, Modal, /copy)
│   └── data/
│       └── forms.json                  ← Config biểu mẫu (từ Bước 1)
├── scripts/
│   └── BatchCreateForms.gs            ← Script tạo 12 form tự động
├── guides/
│   ├── deployment-guide.md             ← SOP deploy GitHub + Vercel
│   ├── template-preparation-guide.md   ← Chuẩn bị file Google Docs
│   └── customization-guide.md          ← Tuỳ chỉnh branding, thêm form
├── examples/
│   └── sample-forms.json               ← Dữ liệu mẫu (12 biểu mẫu)
└── case-study.md                       ← Bài viết chia sẻ kinh nghiệm
```

## 📋 Danh sách 12 biểu mẫu có sẵn

| # | Mã | Tên | Phòng ban |
|---|-----|------|-----------|
| 1 | BM.HCNS.01 | Phiếu Yêu Cầu Tuyển Dụng | HCNS |
| 2 | BM.HCNS.02 | Đơn Xin Nghỉ Phép | HCNS |
| 3 | BM.HCNS.03 | Tờ Trình Đề Xuất | HCNS |
| 4 | BM.KT.01 | Giấy Đề Nghị Tạm Ứng | Kế Toán |
| 5 | BM.KT.02 | Đề Nghị Thanh Toán | Kế Toán |
| 6 | BM.KT.03 | Phiếu Thu | Kế Toán |
| 7 | BM.KT.04 | Phiếu Chi | Kế Toán |
| 8 | BM.MH.01 | Phiếu Yêu Cầu Mua Hàng | Mua Hàng |
| 9 | BM.VH.01 | Biên Bản Họp | Vận Hành |
| 10 | BM.VH.02 | Biên Bản Bàn Giao Công Việc | Vận Hành |
| 11 | BM.VH.03 | Biên Bản Nghiệm Thu | Vận Hành |
| 12 | BM.IT.01 | Phiếu Yêu Cầu Hỗ Trợ IT | IT |

---

## 📜 License

Được tạo bởi Tuyết Chinh. Sử dụng cho học viên của Chinh. Vui lòng không chia sẻ rộng rãi.
