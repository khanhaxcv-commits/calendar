import { DESIGN, PAGE_PAD } from '../lib/design'
import type { Variant } from './MonthCalendar'
import { At, DesktopFooter, Logo } from './SheetParts'
import { asset } from '../lib/asset'

/**
 * Mặt trước của bìa trước: ảnh chào năm mới (public/covers/ricoh-print-enhanced.png) + logo ở khoảng trắng phía trên
 * chữ "Chúc Mừng Năm Mới" + footer thông tin công ty ở đáy trang.
 * Ảnh rộng theo bề ngang trang, bám mép trên; phần dưới là nền cùng tông với đáy ảnh.
 */
export function CoverImage({ variant }: { variant: Variant }) {
  const { w, h } = DESIGN[variant]
  return (
    <div className="relative overflow-hidden rounded-2xl" style={{ width: w, height: h, background: '#fcfbfc' }}>
      <img
        src={asset('/covers/ricoh-print-enhanced.png')}
        alt="Chúc mừng năm mới 2027 — giải pháp thiết bị văn phòng"
        draggable={false}
        className="absolute top-0 left-0 w-full"
      />
      {variant === 'desktop' && (
        <>
          <At x={PAGE_PAD} y={42}>
            <Logo height={92} />
          </At>
          <DesktopFooter />
        </>
      )}
    </div>
  )
}
