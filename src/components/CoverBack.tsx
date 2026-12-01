import { DESIGN, PAGE_PAD } from '../lib/design'
import { DesktopBackground, DesktopFooter, DesktopHeader } from './SheetParts'
import { asset } from '../lib/asset'

/**
 * Mặt sau của bìa trước (bản ngang): giữ header + footer, phần thân là bộ ảnh hoạt động xếp lệch
 * (3 cột, mỗi ô giữ đúng tỉ lệ ảnh gốc, bo góc). Ảnh đã nén sẵn ở public/gallery/web.
 */
interface Tile {
  src: string
  alt: string
  /** tỉ lệ rộng/cao THẬT của ảnh — ô luôn giữ đúng tỉ lệ này nên ảnh không bị cắt hay méo */
  ratio: number
}

const BASE = asset('/gallery/web')
/** Mỗi cột: các ảnh xếp chồng theo tỉ lệ gốc; độ rộng cột được tính tự động (layoutGrid) */
type Column = { tiles: Tile[] }
const COLUMNS_A: Column[] = [
  {
    tiles: [
      { src: 'dji-0811', alt: 'Kho máy photocopy', ratio: 1500 / 844 },
      { src: 'dji-0814', alt: 'Bốc xếp máy lên xe', ratio: 1500 / 844 },
    ],
  },
  {
    tiles: [
      { src: 'xe-giao-hang', alt: 'Xe giao hàng CopiersVN', ratio: 1448 / 1086 },
      { src: 'dji-1021', alt: 'Kỹ thuật viên bảo trì máy', ratio: 1500 / 844 },
      { src: 'ky-thuat', alt: 'Kỹ thuật viên hướng dẫn khách hàng', ratio: 1500 / 844 },
    ],
  },
  {
    tiles: [
      { src: 'giao-may', alt: 'Giao máy tận nơi', ratio: 1086 / 1448 },
      { src: 'xe-mo-cua', alt: 'Xe CopiersVN mở cửa sau', ratio: 1448 / 1086 },
      { src: 'khach-hang', alt: 'Kỹ thuật viên thao tác trên màn hình máy', ratio: 1500 / 844 },
    ],
  },
]

/** Kiểu B (mặt sau bìa trước): lật ngược thứ tự cột và đảo vị trí ảnh so với kiểu A */
const COLUMNS_B: Column[] = [
  {
    tiles: [
      { src: 'khach-hang', alt: 'Kỹ thuật viên thao tác trên màn hình máy', ratio: 1500 / 844 },
      { src: 'xe-mo-cua', alt: 'Xe CopiersVN mở cửa sau', ratio: 1448 / 1086 },
      { src: 'giao-may', alt: 'Giao máy tận nơi', ratio: 1086 / 1448 },
    ],
  },
  {
    tiles: [
      { src: 'ky-thuat', alt: 'Kỹ thuật viên hướng dẫn khách hàng', ratio: 1500 / 844 },
      { src: 'dji-1021', alt: 'Kỹ thuật viên bảo trì máy', ratio: 1500 / 844 },
      { src: 'xe-giao-hang', alt: 'Xe giao hàng CopiersVN', ratio: 1448 / 1086 },
    ],
  },
  {
    tiles: [
      { src: 'dji-0814', alt: 'Bốc xếp máy lên xe', ratio: 1500 / 844 },
      { src: 'dji-0811', alt: 'Kho máy photocopy', ratio: 1500 / 844 },
    ],
  },
]

const GAP = 12
/** Viền trắng quanh mỗi ảnh (px) */
const BORDER = 5
/** Vùng thân trang dành cho lưới ảnh: dưới header, trên footer */
const AREA_TOP = 144
const AREA_BOTTOM = 757

/**
 * Tính kích thước lưới để MỌI ảnh giữ đúng tỉ lệ gốc (không cắt, không méo):
 * mỗi cột cao bằng nhau (H), tổng bề ngang các cột vừa đúng bề ngang trang trừ lề.
 * Cột i rộng w_i thì cao = Σ((w_i − 2·BORDER)/ratio + 2·BORDER) + GAP·(n−1) = H
 *   → w_i = (H − c_i) / S_i, với S_i = Σ 1/ratio, c_i = GAP·(n−1) + 2·BORDER·n − 2·BORDER·S_i
 * Σ w_i = W − 2·GAP  →  H = (W − 2·GAP + Σ c_i/S_i) / Σ 1/S_i
 */
function layoutGrid(columns: Column[], width: number, gap = GAP) {
  const S = columns.map((c) => c.tiles.reduce((sum, t) => sum + 1 / t.ratio, 0))
  const C = columns.map((c, i) => gap * (c.tiles.length - 1) + 2 * BORDER * c.tiles.length - 2 * BORDER * S[i])
  const inner = width - gap * (columns.length - 1)
  const H = (inner + C.reduce((sum, c, i) => sum + c / S[i], 0)) / S.reduce((sum, s) => sum + 1 / s, 0)
  const widths = S.map((s, i) => (H - C[i]) / s)
  return { H, widths }
}

/** Lưới ảnh giữ đúng tỉ lệ gốc, rộng đúng `width`; chiều cao tự tính (xem layoutGrid) */
export function PhotoGrid({ columns, width, gap = GAP }: { columns: Column[]; width: number; gap?: number }) {
  const { H, widths } = layoutGrid(columns, width, gap)
  return (
    <div className="flex" style={{ width, height: H, gap }}>
      {columns.map((col, i) => (
        <div key={i} className="flex shrink-0 flex-col" style={{ width: widths[i], gap }}>
          {col.tiles.map((t) => (
            <div
              key={t.src}
              className="box-border shrink-0 overflow-hidden rounded-[14px] bg-white"
              style={{
                width: widths[i],
                height: (widths[i] - 2 * BORDER) / t.ratio + 2 * BORDER,
                border: `${BORDER}px solid #fff`,
                boxShadow: '0 6px 16px rgba(120,60,10,0.18)',
              }}
            >
              <img src={`${BASE}/${t.src}.jpg`} alt={t.alt} draggable={false} className="block size-full rounded-[9px] object-cover" />
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

/** Bìa sau (Tri ân): 2 cột ảnh lớn — kho máy + bốc xếp | xe giao hàng + bảo trì + hướng dẫn khách */
export const THANKS_COLUMNS: Column[] = [COLUMNS_A[0], COLUMNS_A[1]]

/** Chiều cao lưới ảnh khi rộng `width` */
export function photoGridHeight(columns: Column[], width: number, gap = GAP) {
  return layoutGrid(columns, width, gap).H
}

export function CoverBack({ layout = 'a' }: { layout?: 'a' | 'b' }) {
  const COLUMNS = layout === 'b' ? COLUMNS_B : COLUMNS_A
  const { w, h } = DESIGN.desktop
  const gridW = w - PAGE_PAD * 2
  const H = photoGridHeight(COLUMNS, gridW)
  // Lưới nằm giữa vùng thân trang theo chiều dọc
  const top = AREA_TOP + Math.max(0, (AREA_BOTTOM - AREA_TOP - H) / 2)
  return (
    <div className="relative overflow-hidden rounded-2xl bg-white" style={{ width: w, height: h }}>
      <DesktopBackground />
      <DesktopHeader />
      <div className="absolute" style={{ left: PAGE_PAD, top }}>
        <PhotoGrid columns={COLUMNS} width={gridW} />
      </div>
      <DesktopFooter />
    </div>
  )
}
