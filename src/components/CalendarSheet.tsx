import { memo } from 'react'
import { COVERS, DESIGN, pageInfo, type Side } from '../lib/design'
import { MonthCalendar, type Variant } from './MonthCalendar'

/** Khoảng trắng phía trên tờ lịch chừa cho gáy lò xo (khớp với ảnh nền trong public/templates) */
const BINDING_GAP = { desktop: 26, mobile: 20 } as const

/**
 * Trang bìa: ảnh bìa đặt giữa tờ lịch trên nền kem cam nhạt.
 * Ảnh bìa cùng tỉ lệ tờ lịch (VD 3342×2280) sẽ phủ kín cả tờ.
 */
function CoverSheet({ src, variant }: { src: string; variant: Variant }) {
  const { w, h } = DESIGN[variant]
  const top = BINDING_GAP[variant]
  const pad = variant === 'desktop' ? 22 : 12
  return (
    <div className="relative overflow-hidden rounded-2xl" style={{ width: w, height: h }}>
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse at 50% 45%,#fffaf5 0%,#fff1e4 60%,#ffe2c6 100%)' }}
      />
      <div className="absolute flex items-center justify-center" style={{ left: pad, right: pad, top: top + pad, bottom: pad }}>
        <img
          src={src}
          alt=""
          draggable={false}
          className="max-h-full max-w-full rounded-xl object-contain select-none"
          style={{ boxShadow: '0 18px 40px rgba(80,40,10,0.25)' }}
        />
      </div>
    </div>
  )
}

/**
 * Một tờ lịch:
 *  - Trang bìa: ảnh bìa (COVERS)
 *  - Trang tháng: ảnh nền tĩnh (thiết kế sẵn) + lưới lịch tháng vẽ bằng code trong vùng trống.
 * Ảnh nền và toạ độ vùng lịch của từng mặt (trước / sau) cấu hình trong lib/design.ts.
 * Tờ lịch dựng ở kích thước khung thiết kế rồi scale cho vừa khung chứa.
 */
export const CalendarSheet = memo(function CalendarSheet({
  page,
  variant,
  side,
  scale,
}: {
  /** 0 = bìa trước, 1–12 = tháng, 13 = bìa sau */
  page: number
  variant: Variant
  side: Side
  scale: number
}) {
  const info = pageInfo(page)
  const { w, h, sides } = DESIGN[variant]
  const { background, calendar: c } = sides[side]
  return (
    <div className="absolute top-0 left-0 origin-top-left" style={{ transform: `scale(${scale})` }}>
      {info.kind === 'cover' ? (
        <CoverSheet src={COVERS[info.cover]} variant={variant} />
      ) : (
        <div className="relative overflow-hidden rounded-2xl bg-white" style={{ width: w, height: h }}>
          <img src={background} alt="" draggable={false} className="absolute inset-0 h-full w-full select-none" />
          <div className="absolute" style={{ left: c.x, top: c.y, width: c.w, height: c.h }}>
            <MonthCalendar month={info.month} year={info.year} variant={variant} side={side} />
          </div>
        </div>
      )}
    </div>
  )
})
