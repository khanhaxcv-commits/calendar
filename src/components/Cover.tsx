/**
 * Trang bìa cuốn lịch dựng bằng HTML/CSS (chữ sắc nét, sửa được nội dung ở COVER_TEXT bên dưới).
 * Bìa trước: "Về Copiers Việt Nam" · Bìa sau: "Tri ân khách hàng".
 * Dùng chung nền, header, trang trí Tết và footer với các trang tháng (SheetParts).
 */
import type { ReactNode } from 'react'
import { DESIGN } from '../lib/design'
import type { Variant } from './MonthCalendar'
import { Artwork } from '../template/Artwork'
import { At, DesktopBackground, DesktopFooter, DesktopHeader, NAVY } from './SheetParts'

/** Nội dung chữ trên 2 trang bìa */
const COVER_TEXT = {
  front: {
    photo: '/brand/doi-ngu-cong-ty-cp-copiers-viet-nam.jpg',
    titleLead: 'Về',
    titleMain: 'Copiers Việt Nam',
    ribbon: 'Có thương hiệu, triệu niềm tin',
    body: 'Từ năm 2015, CopiersVN đồng hành cùng doanh nghiệp trong việc lựa chọn, sử dụng và duy trì thiết bị văn phòng. Chúng tôi hướng đến sự ổn định trong vận hành, minh bạch trong giao dịch và trách nhiệm trong từng dịch vụ.',
    products: ['Máy photocopy', 'Máy in', 'Máy scan', 'Máy tính', 'Vật tư, linh kiện'],
  },
  back: {
    photo: '/covers/anh-tri-an.jpg',
    title: 'TRI ÂN KHÁCH HÀNG',
    ribbon: 'Chân thành cảm ơn Quý khách đã tin tưởng đồng hành cùng CopiersVN',
    body: 'Từ năm 2015 đến nay, sự tin tưởng của Quý khách chính là động lực để CopiersVN không ngừng hoàn thiện dịch vụ bán, cho thuê, sửa chữa, bảo trì và tư vấn thiết bị văn phòng. Chúng tôi trân trọng từng cơ hội được đồng hành cùng doanh nghiệp trên hành trình vận hành hiệu quả, ổn định và tiết kiệm chi phí.',
    quote: 'Sự hài lòng của Quý khách là giá trị bền vững của CopiersVN.',
    thanks: 'Xin trân trọng cảm ơn!',
  },
}

/* ---------- Biểu tượng dịch vụ ---------- */
const iconProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
}
const ServiceIcons = {
  sell: (
    <svg {...iconProps}>
      <path d="M7 8V3.5h10V8" />
      <rect x="3" y="8" width="18" height="9" rx="2" />
      <path d="M7 14h10v6.5H7z" />
      <path d="M17.5 11h.01" />
    </svg>
  ),
  rent: (
    <svg {...iconProps}>
      <path d="M12 3 2.5 8 12 13l9.5-5z" />
      <path d="m2.5 12 9.5 5 9.5-5" />
      <path d="m2.5 16 9.5 5 9.5-5" />
    </svg>
  ),
  repair: (
    <svg {...iconProps}>
      <path d="M14.7 6.3a4 4 0 0 0 5 5l-9.4 9.4a2.1 2.1 0 0 1-3-3z" />
      <path d="M4 4l5 5M3 7l3-3" />
      <path d="m13 13 7 7" />
    </svg>
  ),
  maintain: (
    <svg {...iconProps}>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6" />
      <circle cx="12" cy="12" r="6.5" />
    </svg>
  ),
  advise: (
    <svg {...iconProps}>
      <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
      <rect x="2.5" y="13" width="4" height="6" rx="1.5" />
      <rect x="17.5" y="13" width="4" height="6" rx="1.5" />
      <path d="M19.5 19v.5a2.5 2.5 0 0 1-2.5 2.5h-3" />
    </svg>
  ),
}
const SERVICES: [keyof typeof ServiceIcons, string, string][] = [
  ['sell', 'Bán', 'thiết bị'],
  ['rent', 'Cho', 'thuê'],
  ['repair', 'Sửa', 'chữa'],
  ['maintain', 'Bảo', 'trì'],
  ['advise', 'Tư', 'vấn'],
]

/* ---------- Khối dùng chung ---------- */
function Photo({ src, w, h, radius = 18 }: { src: string; w: number; h: number; radius?: number }) {
  return (
    <div
      className="overflow-hidden border-[5px] border-white bg-white"
      style={{ width: w, height: h, borderRadius: radius, boxShadow: '0 14px 32px rgba(120,60,10,0.22)' }}
    >
      <img src={src} alt="" draggable={false} className="h-full w-full object-cover select-none" style={{ borderRadius: radius - 5 }} />
    </div>
  )
}

/** Dải xanh đậm vát chéo + 2 vạch cam ở cuối */
function Ribbon({ children, fontSize, padY = 0.45 }: { children: ReactNode; fontSize: number; padY?: number }) {
  return (
    <div className="flex items-stretch" style={{ fontSize }}>
      <div
        className="flex items-center font-semibold text-white"
        style={{
          background: `linear-gradient(90deg, ${NAVY}, #243b8a)`,
          clipPath: 'polygon(0.7em 0, 100% 0, calc(100% - 0.7em) 100%, 0 100%)',
          padding: `${padY}em 1.3em ${padY}em 1.1em`,
          lineHeight: 1.3,
        }}
      >
        {children}
      </div>
      <div className="flex shrink-0" style={{ marginLeft: '0.15em' }}>
        {[0, 1].map((i) => (
          <span key={i} className="bg-brand-500" style={{ width: '0.45em', marginLeft: '0.2em', clipPath: 'polygon(60% 0, 100% 0, 40% 100%, 0 100%)' }} />
        ))}
      </div>
    </div>
  )
}

function Paragraph({ children, fontSize }: { children: ReactNode; fontSize: number }) {
  return (
    <p className="border-l-[3px] border-brand-500 pl-[0.9em] text-stone-700" style={{ fontSize, lineHeight: 1.55 }}>
      {children}
    </p>
  )
}

function ServiceCards({ size }: { size: number }) {
  return (
    <div className="grid grid-cols-5" style={{ gap: size * 0.14 }}>
      {SERVICES.map(([icon, a, b]) => (
        <div
          key={icon}
          className="flex flex-col items-center rounded-xl border border-brand-400/30 bg-white text-center"
          style={{ padding: `${size * 0.16}px 4px ${size * 0.14}px`, boxShadow: '0 4px 12px rgba(234,88,12,0.10)' }}
        >
          <span className="text-brand-500" style={{ width: size * 0.36, height: size * 0.36 }}>
            {ServiceIcons[icon]}
          </span>
          <span className="font-bold text-[#b8430f]" style={{ fontSize: size * 0.17, lineHeight: 1.2, marginTop: size * 0.07 }}>
            {a}
            <br />
            {b}
          </span>
        </div>
      ))}
    </div>
  )
}

function ProductPill({ fontSize }: { fontSize: number }) {
  return (
    <div
      className="flex items-center justify-center gap-[0.55em] rounded-full border border-brand-400/40 bg-[#fff1e4] font-semibold whitespace-nowrap"
      style={{ fontSize, padding: '0.55em 1em', color: '#3b2a20' }}
    >
      {COVER_TEXT.front.products.map((p) => (
        <span key={p} className="flex items-center gap-[0.55em]">
          <span className="text-brand-500">•</span>
          {p}
        </span>
      ))}
    </div>
  )
}

function QuotePill({ fontSize }: { fontSize: number }) {
  return (
    <div
      className="flex items-center justify-center gap-[0.5em] rounded-full font-semibold text-white"
      style={{ fontSize, padding: '0.6em 1.1em', background: 'linear-gradient(90deg,#f76707,#f97316 55%,#ea580c)', boxShadow: '0 6px 14px rgba(234,88,12,0.25)' }}
    >
      <span className="leading-none" style={{ fontSize: '1.6em' }}>“</span>
      {COVER_TEXT.back.quote}
      <span className="leading-none" style={{ fontSize: '1.6em' }}>”</span>
    </div>
  )
}

function Thanks({ fontSize }: { fontSize: number }) {
  return (
    <div className="flex items-center justify-center gap-[0.7em] font-extrabold" style={{ fontSize, color: NAVY }}>
      <span className="h-[2px] w-[2.4em] rounded-full bg-brand-500" />
      {COVER_TEXT.back.thanks}
      <span className="h-[2px] w-[2.4em] rounded-full bg-brand-500" />
    </div>
  )
}

/* ---------- Bản ngang (máy tính) ---------- */
function DesktopCover({ cover }: { cover: 'front' | 'back' }) {
  const { w, h } = DESIGN.desktop
  const t = COVER_TEXT
  return (
    <div className="relative overflow-hidden rounded-2xl bg-white" style={{ width: w, height: h }}>
      <DesktopBackground />
      <DesktopHeader />

      {cover === 'front' ? (
        <>
          <At x={32} y={314}>
            {/* ảnh ngang 16:9 → khung chữ nhật đúng tỉ lệ để thấy trọn ảnh */}
            <div className="relative" style={{ width: 478, height: 273 }}>
              {/* khối cam lệch góc phía sau ảnh */}
              <div
                className="absolute rounded-2xl"
                style={{ left: -16, top: -16, width: 250, height: 190, background: 'linear-gradient(135deg,#fdba74,#f97316)' }}
              />
              <div className="relative">
                <Photo src={t.front.photo} w={478} h={273} radius={12} />
              </div>
              {/* ô thông tin chữ nhật đè góc dưới trái ảnh */}
              <div
                className="absolute flex items-center gap-3 rounded-xl bg-white"
                style={{ left: 16, bottom: -38, padding: '12px 24px 12px 16px', boxShadow: '0 10px 26px rgba(120,60,10,0.2)' }}
              >
                <svg viewBox="0 0 24 24" className="size-10 shrink-0 text-brand-500" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="9" r="6" />
                  <circle cx="12" cy="9" r="2.5" />
                  <path d="M8.5 14 7 22l5-3 5 3-1.5-8" />
                </svg>
                <div className="leading-tight whitespace-nowrap">
                  <div className="text-[26px] leading-none font-extrabold" style={{ color: NAVY }}>10+</div>
                  <div className="mt-1 text-[15px] font-medium text-stone-600">Năm kinh nghiệm</div>
                </div>
              </div>
            </div>
          </At>
          {/* cột phải bắt đầu dưới cành mai */}
          <At x={538} y={282} style={{ width: 546 }}>
            <div className="flex flex-col gap-[15px]">
              <h1 className="leading-none font-extrabold tracking-tight" style={{ fontSize: 44 }}>
                <span style={{ color: NAVY }}>{t.front.titleLead} </span>
                <span className="text-brand-500">{t.front.titleMain}</span>
              </h1>
              <Ribbon fontSize={21}>{t.front.ribbon}</Ribbon>
              <Paragraph fontSize={15.5}>{t.front.body}</Paragraph>
              <ServiceCards size={100} />
              <ProductPill fontSize={14} />
            </div>
          </At>
        </>
      ) : (
        <>
          <At x={32} y={206} style={{ width: 560 }}>
            <div className="flex flex-col gap-[13px]">
              <h1 className="leading-none font-extrabold tracking-tight text-brand-500" style={{ fontSize: 46 }}>
                {t.back.title}
              </h1>
              <Ribbon fontSize={16} padY={0.4}>
                {t.back.ribbon}
              </Ribbon>
              <Paragraph fontSize={14.5}>{t.back.body}</Paragraph>
              <QuotePill fontSize={15} />
              <ServiceCards size={92} />
              <Thanks fontSize={22} />
            </div>
          </At>
          <At x={612} y={282}>
            <Photo src={t.back.photo} w={472} h={424} />
          </At>
        </>
      )}

      <DesktopFooter />
    </div>
  )
}

/* ---------- Bản dọc (điện thoại): dùng chung header + footer với trang tháng bản dọc ---------- */
function MobileCover({ cover }: { cover: 'front' | 'back' }) {
  const { w, h, sides } = DESIGN.mobile
  const c = sides.front.calendar
  const t = COVER_TEXT
  return (
    <div className="relative overflow-hidden rounded-2xl bg-white" style={{ width: w, height: h }}>
      <div className="absolute inset-0">
        <Artwork variant="mobile" side="front" guide={false} />
      </div>
      <div className="absolute flex flex-col gap-2.5" style={{ left: c.x, top: c.y, width: c.w, height: c.h }}>
        <Photo src={cover === 'front' ? t.front.photo : t.back.photo} w={c.w} h={168} radius={14} />
        {cover === 'front' ? (
          <>
            <h1 className="leading-none font-extrabold" style={{ fontSize: 25 }}>
              <span style={{ color: NAVY }}>{t.front.titleLead} </span>
              <span className="text-brand-500">{t.front.titleMain}</span>
            </h1>
            <Ribbon fontSize={13}>{t.front.ribbon}</Ribbon>
            <Paragraph fontSize={11.5}>{t.front.body}</Paragraph>
            <ServiceCards size={68} />
          </>
        ) : (
          <>
            <h1 className="leading-none font-extrabold text-brand-500" style={{ fontSize: 25 }}>
              {t.back.title}
            </h1>
            <Paragraph fontSize={11}>{t.back.body}</Paragraph>
            <QuotePill fontSize={10} />
            <Thanks fontSize={15} />
          </>
        )}
      </div>
    </div>
  )
}

export function Cover({ cover, variant }: { cover: 'front' | 'back'; variant: Variant }) {
  return variant === 'desktop' ? <DesktopCover cover={cover} /> : <MobileCover cover={cover} />
}
