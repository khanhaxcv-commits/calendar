import { memo } from 'react'
import { DESIGN, type Side } from '../lib/design'
import { MonthCalendar, type Variant } from './MonthCalendar'

/**
 * Một tờ lịch = ảnh nền tĩnh (thiết kế sẵn) + lưới lịch tháng vẽ bằng code trong vùng trống.
 * Ảnh nền và toạ độ vùng lịch của từng mặt (trước / sau) cấu hình trong lib/design.ts.
 * Tờ lịch dựng ở kích thước khung thiết kế rồi scale cho vừa khung chứa.
 */
export const CalendarSheet = memo(function CalendarSheet({
  month,
  year,
  variant,
  side,
  scale,
}: {
  month: number
  year: number
  variant: Variant
  side: Side
  scale: number
}) {
  const { w, h, sides } = DESIGN[variant]
  const { background, calendar: c } = sides[side]
  return (
    <div className="absolute top-0 left-0 origin-top-left" style={{ transform: `scale(${scale})` }}>
      <div className="relative overflow-hidden rounded-2xl bg-white" style={{ width: w, height: h }}>
        <img src={background} alt="" draggable={false} className="absolute inset-0 h-full w-full select-none" />
        <div className="absolute" style={{ left: c.x, top: c.y, width: c.w, height: c.h }}>
          <MonthCalendar month={month} year={year} variant={variant} side={side} />
        </div>
      </div>
    </div>
  )
})
