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

const SERVICES: [icon: string, label: string][] = [
  ['print', 'Bán máy'],
  ['calendar-check', 'Cho thuê'],
  ['screwdriver-wrench', 'Sửa chữa'],
  ['gear', 'Bảo trì'],
  ['headset', 'Tư vấn'],
]

function ServiceStrip() {
  const { w } = DESIGN.desktop
  return (
    <div
      className="absolute flex items-center"
      style={{ left: PAGE_PAD, width: w - PAGE_PAD * 2, top: SERVICE_STRIP.top, height: SERVICE_STRIP.bottom - SERVICE_STRIP.top }}
    >
      {SERVICES.map(([icon, label], i) => (
        <div
          key={label}
          className={`flex flex-1 items-center justify-center gap-[14px] ${i > 0 ? 'border-l border-neutral-300' : ''}`}
          style={{ height: 62 }}
        >
          <span
            className="flex shrink-0 items-center justify-center rounded-2xl text-white"
            style={{
              width: 62,
              height: 62,
              fontSize: 28,
              background: 'linear-gradient(145deg,#fb923c 0%,#f97316 45%,#ea580c 100%)',
              boxShadow: '0 6px 14px -6px rgba(234,88,12,.55)',
            }}
          >
            <Fa name={icon} />
          </span>
          <span className="leading-none font-bold whitespace-nowrap" style={{ fontSize: 23, color: '#1f2937' }}>
            {label}
          </span>
        </div>
      ))}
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
              className="leading-none font-extrabold tracking-[0.01em] whitespace-nowrap text-brand-600"
              style={{ fontSize: 24 }}
            >
              {BRAND.companyName}
            </div>
          </div>
          <ServiceStrip />
          <DesktopFooter />
        </>
      )}
    </div>
  )
}
