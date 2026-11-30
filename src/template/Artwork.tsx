/**
 * Phần trang trí của trang tháng (header, ảnh sản phẩm / khung ghi chú, footer, trang trí Tết), dựng bằng HTML/CSS.
 * Lịch tháng được CalendarSheet đặt chồng lên vùng lịch (lib/design.ts).
 * Xem riêng phần trang trí: chạy `npm run dev` rồi mở /design/template.html?v=desktop (hoặc v=mobile; &side=back
 * cho mặt sau, &guide=1 để thấy vùng lịch).
 */
import { BRAND } from '../brand'
import { ClockIcon, GlobeIcon, PhoneIcon, PinIcon } from '../components/icons'
import type { Variant } from '../components/MonthCalendar'
import { At, Company, DesktopBackground, DesktopFooter, DesktopHeader, Logo } from '../components/SheetParts'
import { DESIGN, type Side } from '../lib/design'

/** Khung ảnh sản phẩm: hình chữ nhật bo góc, nền phòng trưng bày sáng, máy đứng trên sàn bóng */
function ProductPanel({ w, h }: { w: number; h: number }) {
  const floor = 0.76
  const machineH = h * 0.64
  return (
    <div className="relative" style={{ width: w, height: h }}>
      <div
        className="absolute inset-0 overflow-hidden rounded-xl border border-brand-400/70"
        style={{ boxShadow: '0 6px 18px rgba(234,88,12,0.10)' }}
      >
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg,#e9eff5 0%,#f6f8fb 45%,#eef2f6 100%)' }} />
        {[0.18, 0.4, 0.62, 0.84].map((p) => (
          <div
            key={p}
            className="absolute"
            style={{
              left: `${p * 100}%`,
              top: '6%',
              width: w * 0.15,
              height: h * floor * 0.86,
              transform: 'translateX(-50%)',
              background: 'linear-gradient(180deg,rgba(255,255,255,0.95),rgba(255,255,255,0.55))',
              filter: 'blur(6px)',
            }}
          />
        ))}
        <div
          className="absolute inset-x-0 bottom-0"
          style={{ top: `${floor * 100}%`, background: 'linear-gradient(180deg,#d9dfe6 0%,#eef1f4 60%,#e4e8ec 100%)' }}
        />
        <div className="absolute inset-x-0 h-px bg-white/80" style={{ top: `${floor * 100}%` }} />
        <div
          className="absolute left-1/2 -translate-x-1/2 rounded-[50%]"
          style={{ top: `${floor * 100 + 1.5}%`, width: w * 0.72, height: h * 0.05, background: 'radial-gradient(ellipse,rgba(40,40,50,0.38) 0%,rgba(40,40,50,0) 70%)' }}
        />
        <img
          src={BRAND.photo}
          alt=""
          draggable={false}
          className="absolute left-1/2 object-contain object-top"
          style={{
            top: `${floor * 100}%`,
            height: machineH,
            width: w * 0.82,
            transform: 'translateX(-50%) scaleY(-1)',
            transformOrigin: 'top',
            opacity: 0.14,
            maskImage: 'linear-gradient(0deg,rgba(0,0,0,0) 55%,#000 100%)',
          }}
        />
        <img
          src={BRAND.photo}
          alt=""
          draggable={false}
          className="absolute left-1/2 -translate-x-1/2 object-contain object-bottom"
          style={{ bottom: `${(1 - floor) * 100 - 1.5}%`, height: machineH, width: w * 0.82, filter: 'drop-shadow(0 10px 14px rgba(30,30,40,0.18))' }}
        />
      </div>
    </div>
  )
}

/** Biểu tượng sổ ghi chú (khung + dòng kẻ) */
function NoteIcon({ size }: { size: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="4" y="4" width="16" height="17" rx="2" />
      <path d="M8 2.5v3M12 2.5v3M16 2.5v3M8 10h8M8 13.5h8M8 17h5" />
    </svg>
  )
}

/** Khung "Ghi chú" mặt sau: thanh tiêu đề cam + phần thân có dòng kẻ */
function NotesPanel({ w, h, headerH, lineGap, fontSize }: { w: number; h: number; headerH: number; lineGap: number; fontSize: number }) {
  const lines = Math.floor((h - headerH - lineGap * 0.4) / lineGap)
  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-brand-400/70 bg-[#fffaf3]" style={{ width: w, height: h, boxShadow: '0 6px 18px rgba(234,88,12,0.10)' }}>
      <div
        className="flex shrink-0 items-center gap-3 bg-gradient-to-b from-brand-400 to-brand-600 px-5 font-bold text-white"
        style={{ height: headerH, fontSize }}
      >
        <NoteIcon size={fontSize * 1.35} />
        Ghi chú
      </div>
      <div className="relative flex-1 px-5">
        {Array.from({ length: lines }, (_, i) => (
          <div key={i} className="absolute inset-x-5 border-b border-stone-300" style={{ top: lineGap * (i + 1) }} />
        ))}
      </div>
    </div>
  )
}

function DesktopArtwork({ side }: { side: Side }) {
  const { w, h } = DESIGN.desktop
  return (
    <div className="relative overflow-hidden bg-white" style={{ width: w, height: h }}>
      <DesktopBackground />

      {/* Header: logo · tên công ty + slogan */}
      <DesktopHeader />

      {/* Mặt trước: ảnh sản phẩm · Mặt sau: khung ghi chú (thẳng hàng với lưới lịch) */}
      {side === 'front' ? (
        <At x={704} y={226.4}>
          <ProductPanel w={380} h={533} />
        </At>
      ) : (
        <At x={704} y={226.4}>
          <NotesPanel w={380} h={533} headerH={31} lineGap={40} fontSize={17} />
        </At>
      )}


      {/* Footer: dải cam phẳng chia cột · Địa chỉ | website | điện thoại + email | giờ làm việc */}
      <DesktopFooter />
    </div>
  )
}

/** Bản điện thoại chỉ có mặt trước */
function MobileArtwork() {
  const { w, h } = DESIGN.mobile
  return (
    <div className="relative overflow-hidden bg-white" style={{ width: w, height: h }}>
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 70% 30% at 95% 4%,#ffe8cc 0%,rgba(255,232,204,0) 70%), #fffaf5' }} />
      <svg className="absolute inset-0" viewBox={`0 0 ${w} ${h}`} width={w} height={h} aria-hidden>
        <path d={`M0 636 C110 658 230 624 400 612 V${h} H0Z`} fill="#fed7aa" opacity="0.7" />
        <path d={`M0 652 C120 670 250 640 400 630 V${h} H0Z`} fill="#f97316" />
      </svg>

      <At x={8} y={24}>
        <Logo height={86} />
      </At>
      <At x={16} y={118}>
        <Company fontSize={14} sloganSize={11} />
      </At>

      <div className="absolute inset-x-0 bottom-0 flex h-[150px] flex-col justify-center gap-1 px-4 text-[11.5px] leading-snug text-white">
        <span className="flex items-center gap-1.5 text-[13px] font-semibold"><PhoneIcon className="size-4 shrink-0" />{BRAND.phones}</span>
        <span className="flex items-center gap-1.5"><GlobeIcon className="size-4 shrink-0" />{BRAND.website} · {BRAND.email}</span>
        <span className="flex items-center gap-1.5"><ClockIcon className="size-4 shrink-0" />{BRAND.hours}</span>
        {BRAND.addresses.map((a) => (
          <span key={a} className="flex items-center gap-1.5"><PinIcon className="size-4 shrink-0" />{a}</span>
        ))}
        <span className="pl-[22px]">MST: <b>{BRAND.taxCode}</b></span>
      </div>
    </div>
  )
}

/** Ảnh nền + (tuỳ chọn) khung đỏ đánh dấu vùng lịch để kiểm tra */
export function Artwork({ variant, side, guide }: { variant: Variant; side: Side; guide: boolean }) {
  const c = DESIGN[variant].sides[side].calendar
  return (
    <div className="relative w-fit" data-artwork>
      {variant === 'desktop' ? <DesktopArtwork side={side} /> : <MobileArtwork />}
      {guide && (
        <div
          className="absolute flex items-center justify-center border-2 border-dashed border-red-500 bg-red-500/10 text-lg font-bold text-red-600"
          style={{ left: c.x, top: c.y, width: c.w, height: c.h }}
        >
          VÙNG LỊCH
        </div>
      )}
    </div>
  )
}
