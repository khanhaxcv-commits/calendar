/**
 * Đường dẫn tới file trong thư mục public/, tự thêm tiền tố `base` của Vite
 * (khi deploy lên GitHub Pages trang nằm ở /calendar/ chứ không phải gốc tên miền).
 * Dùng: asset('/covers/anh.jpg')
 */
export const asset = (path: string) => import.meta.env.BASE_URL + path.replace(/^\//, '')
