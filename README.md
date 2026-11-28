# Tran Van Trang | Backend Developer Intern Portfolio

Portfolio một trang cho sinh viên IT năm 4 đang xin thực tập Backend Developer. Xây bằng Vite + React + TypeScript + Tailwind CSS 4, Framer Motion và Lucide React. Deploy tự động lên GitHub Pages tại https://trangok2005.github.io/.

## Chạy locally

Yêu cầu Node.js 20.19+ hoặc 22+.

```bash
npm install
npm run dev
```

Các lệnh kiểm tra:

```bash
npm run lint
npm run typecheck
npm run build
npm run preview
```

## Cấu trúc chính

```text
src/
  components/     Navbar, Hero, OrbitSkills, About, Skills, Projects, ProjectCard, Footer, ...
  data/           Toàn bộ nội dung cần chỉnh sửa
  hooks/          useTheme, useActiveSection, useTypingEffect, useMediaQuery
  index.css       Design tokens (CSS variables), dark/light, reduced-motion
public/
  images/         avatar.webp, og-preview.webp
  projects/       Ảnh minh họa WebP của dự án
  favicon.svg
  robots.txt
  sitemap.xml
  TranVanTrang_Intern_CV.pdf
.github/workflows/deploy.yml
scripts/generate-images.mjs
```

## Sửa nội dung

- Thông tin cá nhân, hero, About, email, GitHub, CV: `src/data/site.ts`.
- Card thông tin About, timeline, số liệu: `src/data/about.ts`.
- Kỹ năng và nhóm kỹ năng: `src/data/skills.ts`.
- Kỹ năng trên các vòng quỹ đạo quanh ảnh: `src/data/orbitSkills.ts`; mỗi item có `{ name, Icon, color }`, trong đó `Icon` là component `react-icons/si` và `color` được truyền vào `--skill-color` của orb.
- Dự án, tag, link, ảnh, highlights: `src/data/projects.ts`.
- Ảnh đại diện nguồn nằm ở `avatar.png` ở gốc repo. Sau khi thay ảnh, chạy `npm run generate:images` để tạo lại `public/images/avatar.webp`, ảnh dự án và ảnh OG.

Các mục sau đang cố tình ẩn theo yêu cầu, không phải chữ placeholder:

- LinkedIn: `site.linkedin = null` trong `src/data/site.ts`.
- Thời gian thực tập: `site.availability = null` trong `src/data/site.ts`.
- Số liệu staff/shifts của Hoành Thánh Counter: không có trong `src/data/projects.ts`.
- Source Code của Hoành Thánh Counter: chưa có trong `src/data/projects.ts` (`links.live` đã điền, `links.source` vẫn để trống). Khi có link, thêm `source` vào object này.

Chỉ điền số liệu/link khi có giá trị thật để tránh hiển thị thông tin không chính xác.

## Giao diện và hiệu ứng

- Dark mode là mặc định; nút chuyển sáng/tối lưu lựa chọn trong `localStorage` với key `theme`, có try/catch.
- Palette nằm trong `src/index.css`: chàm là màu chính, xanh ngọc là màu phụ, tông ấm chỉ dùng tối đa 1 điểm nhấn nhỏ mỗi màn hình. Nút chính có nền chàm đặc; nút phụ chỉ viền `--line`.
- Gradient `--gradient` chỉ dùng cho chữ "Trang", viền khung ảnh, thanh tiến trình và gạch chân menu active. Nền chỉ có 2 blob chàm/xanh ngọc mờ lệch góc, cursor glow dùng màu chàm đặc mờ.
- Typing effect, count-up, tilt 3D, hover glow, scroll reveal và cursor glow desktop.
- Hero dùng orbit skills: desktop có 2 vòng (28s/40s, quay ngược chiều), mobile có 1 vòng 5 icon chậm hơn. Tooltip hiện khi hover/focus; vòng tạm dừng khi hover icon; parallax tối đa 6 độ.
- Orbit chạy bằng requestAnimationFrame, chỉ ghi trực tiếp transform/opacity, tạm dừng khi tab ẩn hoặc hero ra khỏi màn hình. `prefers-reduced-motion` giữ icon đứng yên.
- Mọi hiệu ứng đều tôn trọng `prefers-reduced-motion`.
- Responsive ở 360px, 768px và 1280px+; điều hướng bàn phím, skip-link, focus ring và modal có focus trap. Ảnh hero bên trái trên desktop, xếp trên và căn giữa trên mobile.

## Deploy

Repo là user site nên URL gốc là `https://trangok2005.github.io/`, Vite dùng `base: '/'` mặc định.

1. Vào Settings > Pages > Build and deployment, chọn Source = GitHub Actions.
2. Mỗi push lên `main` sẽ chạy `.github/workflows/deploy.yml`: lint, typecheck, build rồi deploy `dist/`.
3. Có thể chạy thủ công bằng nút Run workflow trong tab Actions.

## Chất lượng

Kết quả Lighthouse đo trên bản build production:

- Mobile: Performance 97, Accessibility 100, Best Practices 100, SEO 100.
- Desktop: Performance 100, Accessibility 100, Best Practices 100, SEO 100.
