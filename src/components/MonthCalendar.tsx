import { buildMonth, formatLunar, type DayCell } from '../lib/calendar'

export type Variant = 'desktop' | 'mobile'

const WEEKDAYS = [
  { full: 'Thứ 2', short: 'T2' },
  { full: 'Thứ 3', short: 'T3' },
  { full: 'Thứ 4', short: 'T4' },
  { full: 'Thứ 5', short: 'T5' },
  { full: 'Thứ 6', short: 'T6' },
  { full: 'Thứ 7', short: 'T7' },
  { full: 'Chủ nhật', short: 'CN' },
]

const EN_MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

/** Cỡ chữ (px) theo bố cục; tháng 6 hàng dùng cỡ nhỏ hơn để vừa ô. */
const SIZES = {
  desktop: { title: 42, en: 24, head: 15, num: 27, lunar: 12.5, holiday: 10, clamp: 2 },
  desktopCompact: { title: 42, en: 24, head: 15, num: 23, lunar: 11.5, holiday: 9.5, clamp: 1 },
  mobile: { title: 30, en: 16, head: 13, num: 22, lunar: 11, holiday: 8.5, clamp: 2 },
}
type Size = (typeof SIZES)['desktop']

function headerColor(i: number): string {
  if (i === 6) return 'bg-gradient-to-b from-sun-500 to-sun-600'
  if (i === 5) return 'bg-gradient-to-b from-sat-500 to-sat-600'
  return 'bg-gradient-to-b from-brand-400 to-brand-600'
}

function Cell({ cell, col, size, showBadge }: { cell: DayCell; col: number; size: Size; showBadge: boolean }) {
  const border = col < 6 ? 'border-r' : ''
  const red = cell.isSunday || cell.isDayOff
  const today = cell.isToday && !cell.outside
  const showAL = cell.day === 1 && !cell.outside
  const lunarFirst = cell.lunar.day === 1
  // Ngày của tháng liền kề: chỉ hiện số + ngày âm, làm mờ
  const holiday = cell.outside ? undefined : cell.holidays[0]

  return (
    <div
      aria-current={today ? 'date' : undefined}
      className={`relative flex min-h-0 flex-col items-center justify-center gap-px overflow-hidden border-b border-stone-200 px-0.5 text-center ${border} ${
        today ? 'bg-[#ffe3c2]' : ''
      }`}
    >
      {today && <span className="pointer-events-none absolute inset-0 ring-2 ring-brand-500 ring-inset" />}
      <div className={`flex flex-col items-center gap-0.5 ${cell.outside ? 'opacity-30' : ''}`}>
        <span
          className={`leading-none font-bold ${today ? 'text-brand-600' : red ? 'text-sun-500' : 'text-stone-900'}`}
          style={{ fontSize: size.num }}
        >
          {cell.day}
        </span>
        <span
          className={`leading-tight ${
            lunarFirst && !cell.outside
              ? 'font-semibold text-brand-600'
              : today
                ? 'font-medium text-stone-700'
                : 'text-stone-500'
          }`}
          style={{ fontSize: size.lunar }}
        >
          {formatLunar(cell.lunar)}
          {showAL && ' ÂL'}
        </span>
      </div>
      {holiday && (
        <span
          title={cell.holidays.map((h) => h.name).join(', ')}
          className={`leading-[1.1] font-semibold ${holiday.dayOff ? 'text-sun-600' : 'text-brand-600'}`}
          style={{
            fontSize: size.holiday,
            display: '-webkit-box',
            WebkitLineClamp: size.clamp,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {holiday.name}
        </span>
      )}
      {today && showBadge && (
        <span className="absolute top-1 right-1 rounded-sm bg-brand-500 px-1 text-[8.5px] leading-tight font-bold text-white uppercase">
          Hôm nay
        </span>
      )}
    </div>
  )
}

/** Tiêu đề tháng + lưới ngày. Kích thước theo khung cha (đặt chiều cao cho khung cha). */
export function MonthCalendar({ month, year, variant }: { month: number; year: number; variant: Variant }) {
  const data = buildMonth(month, year)
  const desktop = variant === 'desktop'
  const size = desktop ? (data.weeks.length > 5 ? SIZES.desktopCompact : SIZES.desktop) : SIZES.mobile

  return (
    <div className="flex h-full w-full flex-col select-none">
      <div className={`flex items-baseline px-1 ${desktop ? 'gap-5 pb-4' : 'gap-3 pb-3'}`}>
        <h2
          className="leading-none font-extrabold tracking-tight whitespace-nowrap text-brand-500 italic"
          style={{ fontSize: size.title }}
        >
          Tháng {String(month).padStart(2, '0')}/{year}
        </h2>
        <span className="w-px self-stretch bg-stone-300" />
        <span className="leading-none font-semibold whitespace-nowrap text-stone-500 italic" style={{ fontSize: size.en }}>
          {EN_MONTHS[month - 1]} {year}
        </span>
      </div>

      <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-stone-200 bg-white">
        <div className="grid grid-cols-7">
          {WEEKDAYS.map((w, i) => (
            <div
              key={w.full}
              className={`py-2 text-center leading-none font-semibold text-white ${headerColor(i)} ${
                i < 6 ? 'border-r border-white/30' : ''
              }`}
              style={{ fontSize: size.head }}
            >
              {desktop ? w.full : w.short}
            </div>
          ))}
        </div>
        <div
          className="grid min-h-0 flex-1 grid-cols-7 [&>*:nth-last-child(-n+7)]:border-b-0"
          style={{ gridTemplateRows: `repeat(${data.weeks.length}, minmax(0, 1fr))` }}
        >
          {data.weeks.flat().map((cell, i) => (
            <Cell key={i} cell={cell} col={i % 7} size={size} showBadge={desktop && data.weeks.length <= 5} />
          ))}
        </div>
      </div>
    </div>
  )
}
