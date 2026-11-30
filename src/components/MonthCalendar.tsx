import { buildMonth, formatLunar, type DayCell } from '../lib/calendar'
import type { Side } from '../lib/design'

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
  desktop: { title: 42, en: 24, head: 15, num: 27, lunar: 12.5, holiday: 10 },
  desktopCompact: { title: 42, en: 24, head: 15, num: 23, lunar: 11.5, holiday: 9.5 },
  mobile: { title: 30, en: 16, head: 13, num: 22, lunar: 11, holiday: 8.5 },
}
/** Chiều cao 1 hàng ngày (px) ở bản ngang */
const ROW_H = 100
type Size = (typeof SIZES)['desktop']

function headerColor(i: number): string {
  if (i === 6) return 'bg-gradient-to-b from-sun-500 to-sun-600'
  if (i === 5) return 'bg-gradient-to-b from-sat-500 to-sat-600'
  return 'bg-gradient-to-b from-brand-400 to-brand-600'
}

function Cell({ cell, col, size }: { cell: DayCell; col: number; size: Size }) {
  const border = col < 6 ? 'border-r' : ''
  const red = cell.isSunday || cell.isDayOff
  const showAL = cell.day === 1 && !cell.outside
  const lunarFirst = cell.lunar.day === 1
  // Ngày của tháng liền kề: chỉ hiện số + ngày âm, làm mờ
  const holiday = cell.outside ? undefined : cell.holidays[0]

  return (
    <div
      className={`relative flex min-h-0 flex-col items-center justify-start overflow-hidden border-b border-stone-200 px-px pt-[7px] text-center ${border}`}
    >
      <div className={`flex flex-col items-center gap-0.5 ${cell.outside ? 'opacity-30' : ''}`}>
        <span
          className={`leading-none font-bold ${red ? 'text-sun-500' : 'text-stone-900'}`}
          style={{ fontSize: size.num }}
        >
          {cell.day}
        </span>
        <span
          className={`leading-tight ${
            lunarFirst && !cell.outside ? 'font-semibold text-brand-600' : 'text-stone-500'
          }`}
          style={{ fontSize: size.lunar }}
        >
          {formatLunar(cell.lunar)}
          {showAL && ' ÂL'}
        </span>
      </div>
      {/* Mọi ô canh theo mép trên nên số ngày luôn thẳng hàng; tên ngày lễ hiện đủ, được xuống dòng */}
      {holiday && (
        <span
          className={`mt-0.5 leading-[1.15] font-semibold ${holiday.dayOff ? 'text-sun-600' : 'text-brand-600'}`}
          style={{ fontSize: size.holiday }}
        >
          {holiday.name}
        </span>
      )}
    </div>
  )
}

/**
 * Ô ngày mặt sau: "số ngày | ngày âm" trên một hàng (không ghi ngày lễ), rồi 2 dòng kẻ để ghi chú.
 * Ngày của tháng liền kề để trống cho gọn.
 */
function NoteCell({ cell, col, size }: { cell: DayCell; col: number; size: Size }) {
  const border = col < 6 ? 'border-r' : ''
  if (cell.outside) return <div className={`border-b border-stone-200 ${border}`} />
  const red = cell.isSunday || cell.isDayOff
  const lunarFirst = cell.lunar.day === 1
  return (
    <div className={`relative flex min-h-0 flex-col items-center overflow-hidden border-b border-stone-200 px-1.5 pt-[7%] ${border}`}>
      <div className="flex items-center gap-1.5 leading-none whitespace-nowrap">
        <span className={`font-bold ${red ? 'text-sun-500' : 'text-stone-900'}`} style={{ fontSize: size.num * 0.86 }}>
          {cell.day}
        </span>
        <span className="text-stone-300" style={{ fontSize: size.lunar * 1.1 }}>
          |
        </span>
        <span className={lunarFirst ? 'font-semibold text-brand-600' : 'text-stone-600'} style={{ fontSize: size.lunar }}>
          {formatLunar(cell.lunar)}
        </span>
      </div>
      {/* 2 dòng kẻ ghi chú */}
      <div className="absolute inset-x-2.5 bottom-[40%] border-b border-stone-300" />
      <div className="absolute inset-x-2.5 bottom-[19%] border-b border-stone-300" />
    </div>
  )
}

/** Tiêu đề tháng + lưới ngày. Kích thước theo khung cha (đặt chiều cao cho khung cha). */
export function MonthCalendar({
  month,
  year,
  variant,
  side = 'front',
}: {
  month: number
  year: number
  variant: Variant
  /** Mặt sau: ô ngày có dòng kẻ ghi chú */
  side?: Side
}) {
  const data = buildMonth(month, year)
  const desktop = variant === 'desktop'
  // Desktop: chiều cao mỗi hàng cố định (như tháng 5 hàng); tháng 4 hàng thì khung lịch ngắn lại
  const fixedRows = desktop && data.weeks.length <= 5
  const size = desktop ? (data.weeks.length > 5 ? SIZES.desktopCompact : SIZES.desktop) : SIZES.mobile

  return (
    <div className="flex h-full w-full flex-col select-none">
      <div className={`flex items-baseline px-1 ${desktop ? 'gap-5 pb-4' : 'gap-3 pb-3'}`}>
        <h2
          className="leading-none font-extrabold tracking-tight whitespace-nowrap text-brand-500"
          style={{ fontSize: size.title }}
        >
          Tháng {String(month).padStart(2, '0')}/{year}
        </h2>
        <span className="w-px self-stretch bg-stone-300" />
        <span className="leading-none font-semibold whitespace-nowrap text-stone-500" style={{ fontSize: size.en }}>
          {EN_MONTHS[month - 1]} {year}
        </span>
      </div>

      <div
        className={`flex min-h-0 flex-col overflow-hidden rounded-xl border border-stone-200 bg-white ${fixedRows ? 'flex-none' : 'flex-1'}`}
      >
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
          style={{
            gridTemplateRows: fixedRows
              ? `repeat(${data.weeks.length}, ${ROW_H}px)`
              : `repeat(${data.weeks.length}, minmax(0, 1fr))`,
          }}
        >
          {data.weeks.flat().map((cell, i) => (
            side === 'back' ? (
              <NoteCell key={i} cell={cell} col={i % 7} size={size} />
            ) : (
              <Cell key={i} cell={cell} col={i % 7} size={size} />
            )
          ))}
        </div>
      </div>
    </div>
  )
}
