import { DESIGN, PAGE_PAD } from '../lib/design'
import type { Variant } from './MonthCalendar'
import { DesktopFooter, Logo } from './SheetParts'
import { BRAND } from '../brand'
import { Fa } from './icons'
import { asset } from '../lib/asset'

/**
 * Mặt trước của bìa trước: ảnh chào năm mới (public/brand/BannerTet2027_MayInVietNam_upscaled.png) + logo ở khoảng trắng phía trên
 * chữ "Chúc Mừng Năm Mới" + footer thông tin công ty ở đáy trang.
 * Ảnh rộng theo bề ngang trang, bám mép trên; phần dưới là nền cùng tông với đáy ảnh.
 */
/** Vùng trắng của ảnh bìa (px thiết kế): từ mép trái tới đường cong cam, từ mép trên tới chữ "Chúc Mừng Năm Mới" */
const WHITE_AREA = { w: 570, h: 200 }

/** Dải dịch vụ nằm giữa vùng trắng dưới ảnh (ảnh hết nội dung ở y≈583) và footer (bắt đầu ở y=769) */
const SERVICE_STRIP = { top: 583, bottom: 769 }

const SERVICES: [icon: string, title: string, note: string][] = [
  ['print', 'Bán máy', 'Photocopy · In · Scan'],
  ['calendar-check', 'Cho thuê', 'Theo tháng, theo năm'],
  ['screwdriver-wrench', 'Sửa chữa', 'Khắc phục sự cố'],
  ['gear', 'Bảo trì', 'Định kỳ, đúng lịch'],
  ['headset', 'Tư vấn', 'Chọn máy phù hợp'],
]

/** Dải đỏ cam trong ảnh (dưới chữ 2027): từ mép trái tới trước 2 vạch xiên, px thiết kế */
const SLOGAN_BAR = { x: 0, y: 490, w: 462, h: 57 }
const PRODUCT_LINE = ['Máy photocopy', 'Máy in', 'Máy scan', 'Máy tính', 'Vật tư, linh kiện']

function SloganBar() {
  return (
    <div
      className="absolute flex flex-col items-center justify-center whitespace-nowrap text-white"
      style={{ left: SLOGAN_BAR.x, top: SLOGAN_BAR.y, width: SLOGAN_BAR.w, height: SLOGAN_BAR.h, textShadow: '0 1px 2px rgba(120,20,0,.35)' }}
    >
      <div className="leading-none font-extrabold tracking-[0.02em]" style={{ fontSize: 22 }}>
        GIẢI PHÁP THIẾT BỊ VĂN PHÒNG
      </div>
      <div className="mt-[6px] leading-none font-semibold" style={{ fontSize: 12.5, color: '#fff3d6' }}>
        {PRODUCT_LINE.join(' · ')}
      </div>
    </div>
  )
}

const ORANGE_GRADIENT = 'linear-gradient(145deg,#fb923c 0%,#f97316 45%,#ea580c 100%)'

function ServiceStrip() {
  const { w } = DESIGN.desktop
  return (
    <div
      className="absolute flex flex-col items-center justify-center"
      style={{ left: PAGE_PAD, width: w - PAGE_PAD * 2, top: SERVICE_STRIP.top, height: SERVICE_STRIP.bottom - SERVICE_STRIP.top, gap: 12 }}
    >
      {/* Tiêu đề nhỏ có 2 vạch cam hai bên */}
      <div className="flex items-center gap-3 text-brand-600" style={{ fontSize: 14 }}>
        <span className="h-[2px] w-16 rounded-full bg-gradient-to-l from-brand-500 to-transparent" />
        <span className="leading-none font-extrabold tracking-[0.22em]">DỊCH VỤ TRỌN GÓI</span>
        <span className="h-[2px] w-16 rounded-full bg-gradient-to-r from-brand-500 to-transparent" />
      </div>

      {/* Thẻ trắng chứa 5 dịch vụ: viền cam nhạt, bóng mềm, vạch cam ở đáy */}
      <div
        className="relative flex w-full items-center overflow-hidden rounded-2xl bg-white"
        style={{ height: 100, border: '1px solid rgba(249,115,22,.22)', boxShadow: '0 14px 30px -18px rgba(234,88,12,.45)' }}
      >
        <span className="absolute inset-x-0 bottom-0 h-[4px]" style={{ background: ORANGE_GRADIENT }} />
        {SERVICES.map(([icon, title, note], i) => (
          <div
            key={title}
            className={`flex flex-1 items-center justify-center gap-[11px] ${i > 0 ? 'border-l border-brand-500/20' : ''}`}
            style={{ height: 58 }}
          >
            <span className="relative shrink-0" style={{ width: 52, height: 52 }}>
              {/* quầng cam nhạt lệch phía sau ô icon */}
              <span className="absolute rounded-2xl " style={{ inset: 0, transform: 'translate(4px,4px)', background: '#fed7aa' }} />
              <span
                className="relative flex size-full items-center justify-center rounded-2xl text-white"
                style={{ fontSize: 24, background: ORANGE_GRADIENT }}
              >
                <Fa name={icon} />
              </span>
            </span>
            <span className="flex flex-col whitespace-nowrap">
              <span className="leading-none font-extrabold" style={{ fontSize: 20, color: '#1f2937' }}>
                {title}
              </span>
              <span className="mt-[7px] leading-none font-medium text-neutral-500" style={{ fontSize: 12 }}>
                {note}
              </span>
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function CoverImage({ variant }: { variant: Variant }) {
  const { w, h } = DESIGN[variant]
  return (
    <div className="relative overflow-hidden rounded-2xl" style={{ width: w, height: h, background: '#fcfbfa' }}>
      <img
        src={asset('/brand/BannerTet2027_MayInVietNam_upscaled.png')}
        alt="Chúc mừng năm mới 2027 — giải pháp thiết bị văn phòng"
        draggable={false}
        className="absolute top-0 left-0 w-full"
      />
      {variant === 'desktop' && (
        <>
          {/* Logo + tên công ty căn giữa vùng trắng góc trái trên (trước đường cong cam, trên chữ "Chúc Mừng Năm Mới") */}
          <div
            className="absolute flex flex-col items-center justify-center"
            style={{ left: 0, top: 0, width: WHITE_AREA.w, height: WHITE_AREA.h, gap: 12 }}
          >
            <Logo height={82} />
            <div
              className="relative leading-none font-extrabold tracking-[0.01em] whitespace-nowrap text-brand-600"
              style={{ fontSize: 24, top: 12 }} /* chỉ dời tên công ty xuống, logo giữ nguyên chỗ */
            >
              {BRAND.companyName}
            </div>
          </div>
          <SloganBar />
          <ServiceStrip />
          <DesktopFooter />
        </>
      )}
    </div>
  )
}
