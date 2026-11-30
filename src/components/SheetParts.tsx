/**
 * Các phần dùng chung của tờ lịch bản ngang: nền, header (logo · tên công ty + slogan · năm), footer.
 * Dùng cho ảnh nền trang tháng (template/Artwork.tsx) và trang bìa (components/Cover.tsx).
 */
import type { CSSProperties, ReactNode } from 'react'
import { DESIGN, PAGE_PAD } from '../lib/design'
import { BRAND } from '../brand'
import { ClockIcon, GlobeIcon, MailIcon, PhoneIcon, PinIcon } from './icons'

export const NAVY = '#1c2d6b'

/** Chỉ cố định chiều cao, chiều rộng tự theo tỉ lệ ảnh để logo không bị méo */
export function Logo({ height }: { height: number }) {
  return <img src={BRAND.logo} alt={BRAND.logoAlt} draggable={false} style={{ height, width: 'auto' }} />
}

export function Company({ fontSize, sloganSize }: { fontSize: number; sloganSize: number }) {
  return (
    <div className="flex flex-col whitespace-nowrap">
      <div className="leading-none font-extrabold tracking-[0.01em]" style={{ color: NAVY, fontSize }}>
        {BRAND.companyName}
      </div>
      <div
        className="flex items-center gap-[0.5em] leading-none font-semibold text-brand-600"
        style={{ fontSize: sloganSize, marginTop: fontSize * 0.5 }}
      >
        <span className="h-[2px] w-[1.6em] rounded-full bg-gradient-to-r from-brand-400 to-brand-600" />
        {BRAND.slogan}
      </div>
    </div>
  )
}

export function At({ x, y, children, style }: { x: number; y: number; children: ReactNode; style?: CSSProperties }) {
  return (
    <div className="absolute" style={{ left: x, top: y, ...style }}>
      {children}
    </div>
  )
}

/** Nền ấm nhẹ, hơi hồng cam ở góc phải trên */
export function DesktopBackground() {
  return (
    <div
      className="absolute inset-0"
      style={{ background: 'radial-gradient(ellipse 60% 55% at 92% 8%,#ffe8cc 0%,rgba(255,232,204,0) 70%), radial-gradient(ellipse at 25% 45%,#fff 0%,#fffaf5 70%,#fff3e8 100%)' }}
    />
  )
}

/** Tên công ty + slogan trong khung viền vuông, canh giữa */
function CompanyCentered() {
  return (
    <div className="flex flex-col items-center whitespace-nowrap">
      <div className="leading-none font-extrabold tracking-[0.01em] text-brand-600" style={{ fontSize: 25 }}>
        {BRAND.companyName}
      </div>
      <div
        className="mt-[11px] leading-none font-bold text-brand-500"
        style={{ fontSize: 19 }}
      >
        {BRAND.slogan}
      </div>
    </div>
  )
}

/** Header 3 cụm cùng chiều cao: logo | tên công ty + slogan | năm 2027 */
export function DesktopHeader() {
  return (
    /* 3 cột: logo | tên công ty | năm 2027. Hai cột ngoài cùng rộng 1fr nên tên công ty luôn nằm đúng giữa trang */
    <At
      x={PAGE_PAD}
      y={38}
      style={{
        width: DESIGN.desktop.w - PAGE_PAD * 2,
        height: 100,
        display: 'grid',
        gridTemplateColumns: '1fr auto 1fr',
        alignItems: 'center',
      }}
    >
      <div className="flex justify-start">
        <Logo height={92} />
      </div>
      <CompanyCentered />
      <div className="flex justify-end">
        <img
          src="/covers/bold-orange-2027-with-swooshes.png"
          alt="2027"
          draggable={false}
          style={{ height: 90, width: 'auto' }}
        />
      </div>
    </At>
  )
}

function FooterDivider() {
  return <span className="h-11 w-px shrink-0 bg-white/60" />
}

/** Biểu tượng mã số thuế (tờ giấy có dòng kẻ), cùng nét với các icon footer */
function TaxIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="12" cy="12" r="10.5" />
      <path d="M8.5 7.5h7v9h-7zM10.3 10.5h3.4M10.3 13.5h3.4" />
    </svg>
  )
}

export function DesktopFooter() {
  const [hoursDays, hoursTime] = BRAND.hours.split(': ')
  return (
    <div
      className="absolute inset-x-0 bottom-0 flex h-[80px] items-center justify-center gap-[13px] px-4 text-[13.5px] leading-[1.45] font-medium whitespace-nowrap text-white"
      style={{ background: 'linear-gradient(90deg,#f76707 0%,#f97316 50%,#e8590c 100%)' }}
    >
      <div className="flex items-center gap-2">
        <PinIcon className="size-6 shrink-0" />
        <span className="text-[15px] font-bold">Địa chỉ:</span>
      </div>
      <FooterDivider />
      <ul className="flex flex-col">
        {BRAND.addresses.map((a) => (
          <li key={a} className="flex items-center gap-2">
            <span className="size-[5px] shrink-0 rounded-full bg-white" />
            {a}
          </li>
        ))}
      </ul>
      <FooterDivider />
      <div className="flex flex-col">
        <span className="flex items-center gap-2 font-semibold">
          <GlobeIcon className="size-[17px] shrink-0" />
          {BRAND.website}
        </span>
        <span className="flex items-center gap-2">
          <TaxIcon className="size-[17px] shrink-0" />
          <span>
            MST: <b className="font-semibold">{BRAND.taxCode}</b>
          </span>
        </span>
      </div>
      <FooterDivider />
      <div className="flex flex-col">
        <span className="flex items-center gap-2 font-semibold">
          <PhoneIcon className="size-[17px] shrink-0" />
          {BRAND.phones}
        </span>
        <span className="flex items-center gap-2">
          <MailIcon className="size-[17px] shrink-0" />
          {BRAND.email}
        </span>
      </div>
      <FooterDivider />
      <div className="flex items-center gap-2.5">
        <ClockIcon className="size-6 shrink-0" />
        <div className="flex flex-col">
          <span>{hoursDays}</span>
          <span className="font-semibold">{hoursTime}</span>
        </div>
      </div>
    </div>
  )
}
