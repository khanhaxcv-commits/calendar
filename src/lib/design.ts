/**
 * Mỗi bố cục (ngang / dọc) có 2 mặt; mỗi mặt = 1 ảnh nền tĩnh + 1 vùng trống để code vẽ lịch.
 *  - Mặt trước: header, lịch, ảnh sản phẩm, footer
 *  - Mặt sau: giống mặt trước nhưng ảnh sản phẩm thay bằng khung "Ghi chú"
 *
 * Toạ độ vùng lịch ghi theo PIXEL CỦA ẢNH NỀN (đo thẳng trong Photoshop/Figma/Canva).
 * Ảnh nền làm ở độ phân giải gấp PX lần khung hiển thị cho nét, nên khung hiển thị = kích thước ảnh / PX.
 * Hai mặt của cùng một bố cục phải cùng kích thước ảnh.
 */
const PX = 3

export type Side = 'front' | 'back'

interface Box {
  x: number
  y: number
  w: number
  h: number
}

interface SideConfig {
  background: string
  calendar: Box
}

const scaleBox = (b: Box): Box => ({ x: b.x / PX, y: b.y / PX, w: b.w / PX, h: b.h / PX })

function layout(image: { w: number; h: number }, sides: Record<Side, SideConfig>) {
  return {
    /** Kích thước khung hiển thị (px) */
    w: image.w / PX,
    h: image.h / PX,
    sides: {
      front: { background: sides.front.background, calendar: scaleBox(sides.front.calendar) },
      back: { background: sides.back.background, calendar: scaleBox(sides.back.calendar) },
    },
  }
}

export const DESIGN = {
  /** Lịch ngang (máy tính, máy tính bảng): ảnh 3342×2280 */
  desktop: layout(
    { w: 3342, h: 2280 },
    {
      front: { background: '/templates/lich-ngang.png', calendar: { x: 108, y: 486, w: 1920, h: 1356 } },
      back: { background: '/templates/lich-ngang-sau.png', calendar: { x: 108, y: 486, w: 1920, h: 1356 } },
    },
  ),
  /** Lịch dọc (điện thoại): ảnh 1200×2400 */
  mobile: layout(
    { w: 1200, h: 2400 },
    {
      front: { background: '/templates/lich-doc.png', calendar: { x: 36, y: 486, w: 1128, h: 1356 } },
      // Điện thoại không có mặt sau: dùng lại mặt trước
      back: { background: '/templates/lich-doc.png', calendar: { x: 36, y: 486, w: 1128, h: 1356 } },
    },
  ),
}
