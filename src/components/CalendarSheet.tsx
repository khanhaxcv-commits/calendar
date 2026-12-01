import { memo } from 'react'
import { DESIGN, pageInfo, type Side } from '../lib/design'
import { Artwork } from '../template/Artwork'
import { Cover } from './Cover'
import { CoverBack } from './CoverBack'
import { CoverImage } from './CoverImage'
import { MonthCalendar, type Variant } from './MonthCalendar'

/**
 * Một tờ lịch, dựng hoàn toàn bằng HTML/CSS:
 *  - Trang bìa: <Cover /> (mặt sau trang bìa là giấy trắng)
 *  - Trang tháng: phần trang trí (header, ảnh sản phẩm / ghi chú, footer — <Artwork />) + lưới lịch tháng.
 * Tờ lịch dựng ở kích thước khung thiết kế (lib/design.ts) rồi scale cho vừa khung chứa.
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
  // Trang tháng (bản ngang): mặt trước và mặt sau đã đổi chỗ cho nhau (mặt trước = ghi chú, mặt sau = ảnh máy + lịch lớn)
  const monthSide: Side = variant === 'desktop' ? (side === 'front' ? 'back' : 'front') : side
  const c = sides[monthSide].calendar
  return (
    <div className="absolute top-0 left-0 origin-top-left select-none" style={{ transform: `scale(${scale})` }}>
      {info.kind === 'cover' ? (
        info.cover === 'front' ? (
          // Bìa trước: mặt trước là ảnh chào năm mới, mặt sau là bộ ảnh hoạt động (xếp kiểu B)
          side === 'back' && variant === 'desktop' ? <CoverBack layout="b" /> : <CoverImage variant={variant} />
        ) : side === 'back' ? (
          info.cover === 'intro' && variant === 'desktop' ? (
            // Mặt sau trang giới thiệu: ảnh đội ngũ (du lịch, liên hoan)
            <CoverBack layout="team" />
          ) : info.cover === 'back' && variant === 'desktop' ? (
            // Mặt sau bìa sau: bộ ảnh tri ân (public/gallery/tri-an-mat-sau)
            <CoverBack layout="tri-an" />
          ) : (
            // Các mặt sau còn lại: giấy trắng trơn
            <div className="rounded-2xl bg-white" style={{ width: w, height: h }} />
          )
        ) : (
          <Cover cover={info.cover === 'intro' ? 'front' : 'back'} variant={variant} />
        )
      ) : (
        <div className="relative overflow-hidden rounded-2xl bg-white" style={{ width: w, height: h }}>
          <div className="absolute inset-0">
            <Artwork variant={variant} side={monthSide} guide={false} month={info.month} />
          </div>
          <div className="absolute" style={{ left: c.x, top: c.y, width: c.w, height: c.h }}>
            <MonthCalendar month={info.month} year={info.year} variant={variant} side={monthSide} />
          </div>
        </div>
      )}
    </div>
  )
})
