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
      front: { background: '/templates/lich-ngang.png', calendar: { x: 108, y: 486, w: 1920, h: 1506 } },
      back: { background: '/templates/lich-ngang-sau.png', calendar: { x: 108, y: 486, w: 1920, h: 1506 } },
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

/** Năm của cuốn lịch */
export const CALENDAR_YEAR = 2027

/** Ảnh bìa: trang đầu và trang cuối cuốn lịch (bìa chỉ có mặt trước) */
export const COVERS = {
  front: '/covers/bia-truoc.png',
  back: '/covers/bia-sau.png',
} as const

/** Cuốn lịch: trang 0 = bìa trước, 1–12 = tháng 1–12, 13 = bìa sau */
export const PAGE_COUNT = 14

export type PageInfo =
  | { kind: 'cover'; cover: keyof typeof COVERS }
  | { kind: 'month'; month: number; year: number }

export function pageInfo(page: number): PageInfo {
  if (page <= 0) return { kind: 'cover', cover: 'front' }
  if (page >= PAGE_COUNT - 1) return { kind: 'cover', cover: 'back' }
  return { kind: 'month', month: page, year: CALENDAR_YEAR }
}

/** Tên trang hiển thị ở thanh điều khiển */
export function pageLabel(page: number): string {
  const info = pageInfo(page)
  if (info.kind === 'cover') return info.cover === 'front' ? 'Bìa trước' : 'Bìa sau'
  return `Tháng ${String(info.month).padStart(2, '0')}/${info.year}`
}
