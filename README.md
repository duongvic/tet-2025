# VitaDoc Reverse Proxy

Dự án này tạo reverse proxy để route traffic từ `tet.vitadoc.io.vn` đến `vitadoc.webflow.io` mà giữ nguyên URL trên trình duyệt.

## Hướng dẫn Deploy lên Vercel

### Cách 1: Deploy trực tiếp (Đơn giản nhất)

1. Đăng nhập vào https://vercel.com
2. Click **"Add New..."** → **"Project"**
3. Kéo thả folder này vào hoặc chọn "Browse" để upload
4. Click **"Deploy"**

### Cách 2: Deploy qua GitHub (Khuyến nghị)

1. Tạo repository mới trên GitHub
2. Upload 2 file: `vercel.json` và `index.html`
3. Vào Vercel → Click **"Add New..."** → **"Project"**
4. Import repository từ GitHub
5. Click **"Deploy"**

## Sau khi Deploy

1. Vercel sẽ cung cấp URL (ví dụ: `vitadoc-proxy.vercel.app`)
2. Test URL này xem có hoạt động không
3. Thêm custom domain:
   - Vào **Settings** → **Domains**
   - Thêm domain: `tet.vitadoc.io.vn`
   - Vercel sẽ yêu cầu bạn tạo CNAME record

## Cấu hình DNS tại ZoneDNS

Sau khi Vercel cung cấp CNAME target:

1. Vào https://zonedns.vn
2. Chọn domain `vitadoc.io.vn`
3. Sửa CNAME record `tet`:
   - **Tên**: `tet`
   - **Loại**: `CNAME`
   - **Giá trị**: `cname.vercel-dns.com` (hoặc giá trị Vercel cung cấp)
   - **TTL**: `300`

## Hoàn thành!

Sau khi DNS propagate (5-30 phút), truy cập `https://tet.vitadoc.io.vn` sẽ hiển thị nội dung từ `vitadoc.webflow.io` với URL giữ nguyên!
