import { memo } from 'react'
import { BRAND } from '../brand'
import { DESIGN } from '../lib/design'
import { ClockIcon, GlobeIcon, MailIcon, PhoneIcon, PinIcon } from './icons'
import { MonthCalendar, type Variant } from './MonthCalendar'


const NAVY = '#1c2d6b'

function Logo({ height }: { height: number }) {
  return <img src={BRAND.logo} alt={BRAND.logoAlt} draggable={false} style={{ height }} className="w-auto" />
}

function Company({ fontSize }: { fontSize: number }) {
  return (
    <div className="leading-tight font-extrabold" style={{ color: NAVY, fontSize }}>
      {BRAND.companyLines.map((l) => (
        <div key={l}>{l}</div>
      ))}
    </div>
  )
}

function Year({ year, fontSize }: { year: number; fontSize: number }) {
  return (
    <div className="relative">
      <span
        className="block leading-none font-extrabold text-white italic"
        style={{ fontSize, textShadow: '0 3px 8px rgba(160,50,0,0.35)' }}
      >
        {year}
      </span>
      {/* nét gạch cong dưới số năm */}
      <svg viewBox="0 0 200 20" className="absolute -bottom-[18%] left-[4%] w-[92%]" aria-hidden>
        <path d="M4 16 C60 2 140 2 196 10" stroke="white" strokeWidth="5" fill="none" strokeLinecap="round" />
      </svg>
    </div>
  )
}

function DesktopSheet({ month, year }: { month: number; year: number }) {
  const { w, h } = DESIGN.desktop
  return (
    <div className="relative overflow-hidden rounded-2xl bg-white" style={{ width: w, height: h }}>
      {/* Hoạ tiết sóng cam */}
      <svg className="pointer-events-none absolute inset-0" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" aria-hidden>
        <defs>
          <linearGradient id="dk-top" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#fdba74" />
            <stop offset="0.5" stopColor="#f97316" />
            <stop offset="1" stopColor="#ea580c" />
          </linearGradient>
          <linearGradient id="dk-bot" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#f97316" />
            <stop offset="1" stopColor="#ea580c" />
          </linearGradient>
        </defs>
        <path d="M640 0 H1114 V118 C1010 70 900 58 800 74 C730 84 680 50 640 0Z" fill="url(#dk-top)" />
        <path d="M560 0 C650 60 760 96 900 92 C990 90 1060 70 1114 46" stroke="#fed7aa" strokeWidth="8" fill="none" />
        <path d="M0 560 C220 610 430 530 640 556 C830 580 980 548 1114 470 V685 H0Z" fill="#fed7aa" opacity="0.7" />
        <path d="M0 585 C250 625 470 560 690 580 C860 596 1000 566 1114 515 V685 H0Z" fill="url(#dk-bot)" />
      </svg>

      {/* Header */}
      <div className="absolute top-[16px] left-[40px] flex items-center gap-6">
        <Logo height={56} />
        <span className="h-12 w-px bg-stone-300" />
        <Company fontSize={19} />
      </div>
      <div className="absolute top-[14px] right-[60px]">
        <Year year={year} fontSize={66} />
      </div>

      {/* Ảnh sản phẩm */}
      <img
        src={BRAND.photo}
        alt={BRAND.photoAlt}
        draggable={false}
        className="absolute top-[108px] right-0 h-[440px] w-[420px] object-cover"
        style={{ clipPath: 'ellipse(100% 78% at 100% 50%)' }}
      />

      {/* Lịch tháng */}
      <div className="absolute top-[100px] left-[36px] h-[430px] w-[636px]">
        <MonthCalendar month={month} year={year} variant="desktop" />
      </div>

      {/* Footer liên hệ */}
      <div className="absolute inset-x-0 bottom-0 flex h-[100px] flex-col items-center justify-center gap-2.5 px-8 text-white">
        <div className="flex items-center gap-8 text-[16.5px] font-semibold whitespace-nowrap">
          <span className="flex items-center gap-2"><PhoneIcon className="size-6" />{BRAND.phones}</span>
          <span className="flex items-center gap-2"><GlobeIcon className="size-6" />{BRAND.website}</span>
          <span className="flex items-center gap-2"><MailIcon className="size-6" />{BRAND.email}</span>
          <span className="flex items-center gap-2"><ClockIcon className="size-6" />{BRAND.hours}</span>
        </div>
        <div className="flex items-center gap-4 text-[15.5px] font-medium whitespace-nowrap">
          <PinIcon className="size-5" />
          <span>{BRAND.addresses[0]}</span>
          <span className="opacity-70">|</span>
          <span>{BRAND.addresses[1]}</span>
          <span className="opacity-70">|</span>
          <span>MST: <b>{BRAND.taxCode}</b></span>
        </div>
      </div>
    </div>
  )
}

function MobileSheet({ month, year }: { month: number; year: number }) {
  const { w, h } = DESIGN.mobile
  return (
    <div className="relative overflow-hidden rounded-2xl bg-white" style={{ width: w, height: h }}>
      <svg className="pointer-events-none absolute inset-0" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" aria-hidden>
        <defs>
          <linearGradient id="mb-top" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#fdba74" />
            <stop offset="1" stopColor="#ea580c" />
          </linearGradient>
        </defs>
        <path d="M250 0 H400 V74 C360 56 320 52 290 40 C270 30 258 16 250 0Z" fill="url(#mb-top)" />
        <path d="M0 596 C110 618 230 584 400 572 V760 H0Z" fill="#fed7aa" opacity="0.7" />
        <path d="M0 612 C120 630 250 600 400 590 V760 H0Z" fill="#f97316" />
      </svg>

      <div className="absolute top-[18px] left-[14px] flex items-center gap-2.5">
        <Logo height={30} />
        <span className="h-7 w-px bg-stone-300" />
        <Company fontSize={10.5} />
      </div>
      <div className="absolute top-[12px] right-[14px]">
        <Year year={year} fontSize={34} />
      </div>

      <div className="absolute top-[80px] right-[12px] left-[12px] h-[500px]">
        <MonthCalendar month={month} year={year} variant="mobile" />
      </div>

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

/** Tờ lịch ở kích thước thiết kế, scale cho vừa khung chứa. */
export const CalendarSheet = memo(function CalendarSheet({
  month,
  year,
  variant,
  scale,
}: {
  month: number
  year: number
  variant: Variant
  scale: number
}) {
  return (
    <div className="absolute top-0 left-0 origin-top-left" style={{ transform: `scale(${scale})` }}>
      {variant === 'desktop' ? <DesktopSheet month={month} year={year} /> : <MobileSheet month={month} year={year} />}
    </div>
  )
})
