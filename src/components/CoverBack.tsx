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
/** Mỗi cột có độ rộng riêng (fr = độ rộng ảnh khi vừa đúng chiều cao thân trang), ảnh xếp chồng theo tỉ lệ gốc. */
type Column = { fr: number; tiles: Tile[] }
const COLUMNS_A: Column[] = [
  {
    fr: 509,
    tiles: [
      { src: 'dji-0811', alt: 'Kho máy photocopy', ratio: 1500 / 844 },
      { src: 'dji-0814', alt: 'Bốc xếp máy lên xe', ratio: 1500 / 844 },
    ],
  },
  {
    fr: 299,
    tiles: [
      { src: 'xe-giao-hang', alt: 'Xe giao hàng CopiersVN', ratio: 1448 / 1086 },
      { src: 'dji-1021', alt: 'Kỹ thuật viên bảo trì máy', ratio: 1500 / 844 },
      { src: 'ky-thuat', alt: 'Kỹ thuật viên hướng dẫn khách hàng', ratio: 1500 / 844 },
    ],
  },
  {
    fr: 212,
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
    fr: 212,
    tiles: [
      { src: 'khach-hang', alt: 'Kỹ thuật viên thao tác trên màn hình máy', ratio: 1500 / 844 },
      { src: 'xe-mo-cua', alt: 'Xe CopiersVN mở cửa sau', ratio: 1448 / 1086 },
      { src: 'giao-may', alt: 'Giao máy tận nơi', ratio: 1086 / 1448 },
    ],
  },
  {
    fr: 299,
    tiles: [
      { src: 'ky-thuat', alt: 'Kỹ thuật viên hướng dẫn khách hàng', ratio: 1500 / 844 },
      { src: 'dji-1021', alt: 'Kỹ thuật viên bảo trì máy', ratio: 1500 / 844 },
      { src: 'xe-giao-hang', alt: 'Xe giao hàng CopiersVN', ratio: 1448 / 1086 },
    ],
  },
  {
    fr: 509,
    tiles: [
      { src: 'dji-0814', alt: 'Bốc xếp máy lên xe', ratio: 1500 / 844 },
      { src: 'dji-0811', alt: 'Kho máy photocopy', ratio: 1500 / 844 },
    ],
  },
]

const GAP = 12
const TOP = 168
const BOTTOM = 753

export function CoverBack({ layout = 'a' }: { layout?: 'a' | 'b' }) {
  const COLUMNS = layout === 'b' ? COLUMNS_B : COLUMNS_A
  const { w, h } = DESIGN.desktop
  return (
    <div className="relative overflow-hidden rounded-2xl bg-white" style={{ width: w, height: h }}>
      <DesktopBackground />
      <DesktopHeader />
      <div
        className="absolute grid"
        style={{
          left: PAGE_PAD,
          top: TOP,
          width: w - PAGE_PAD * 2,
          height: BOTTOM - TOP,
          gap: GAP,
          gridTemplateColumns: COLUMNS.map((c) => `${c.fr}fr`).join(' '),
        }}
      >
        {COLUMNS.map((col, i) => (
          <div key={i} className="flex min-h-0 flex-col justify-between">
            {col.tiles.map((t) => (
              <div
                key={t.src}
                className="box-border w-full overflow-hidden rounded-[14px] border-[5px] border-white bg-white"
                style={{ aspectRatio: t.ratio, boxShadow: '0 6px 16px rgba(120,60,10,0.18)' }}
              >
                <img src={`${BASE}/${t.src}.jpg`} alt={t.alt} draggable={false} className="size-full rounded-[9px] object-cover" />
              </div>
            ))}
          </div>
        ))}
      </div>
      <DesktopFooter />
    </div>
  )
}
