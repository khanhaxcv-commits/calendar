import { memo } from 'react'
import { buildMonth, formatLunar, type DayCell } from '../lib/calendar'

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

function headerColor(i: number): string {
  if (i === 6) return 'bg-gradient-to-b from-sun-500 to-sun-600'
  if (i === 5) return 'bg-gradient-to-b from-sat-500 to-sat-600'
  return 'bg-gradient-to-b from-brand-400 to-brand-600'
}

function Cell({ cell, col }: { cell: DayCell | null; col: number }) {
  const border = col < 6 ? 'border-r' : ''
  if (!cell) return <div className={`border-b border-stone-200 ${border}`} />

  const red = cell.isSunday || cell.isDayOff
  const showAL = cell.day === 1
  const lunarFirst = cell.lunar.day === 1
  const holiday = cell.holidays[0]

  return (
    <div
      className={`relative flex flex-col items-center justify-center gap-px border-b sm:gap-0.5 border-stone-200 px-0.5 text-center ${border} ${
        cell.isToday ? 'bg-brand-50' : ''
      }`}
    >
      {cell.isToday && (
        <span className="pointer-events-none absolute inset-0.5 rounded-md ring-2 ring-brand-500 sm:inset-1" />
      )}
      <span
        className={`text-xl leading-none font-bold sm:text-3xl ${red ? 'text-sun-500' : 'text-stone-900'}`}
      >
        {cell.day}
      </span>
      <span
        className={`text-[10px] leading-tight sm:text-xs ${
          lunarFirst ? 'font-semibold text-brand-600' : 'text-stone-500'
        }`}
      >
        {formatLunar(cell.lunar)}
        {showAL && ' ÂL'}
      </span>
      {holiday && (
        <span
          title={cell.holidays.map((h) => h.name).join(', ')}
          className={`line-clamp-2 text-[8px] leading-[1.1] font-semibold sm:text-[10px] sm:leading-tight ${
            holiday.dayOff ? 'text-sun-600' : 'text-brand-600'
          }`}
        >
          {holiday.name}
        </span>
      )}
    </div>
  )
}

export const MonthPage = memo(function MonthPage({ month, year }: { month: number; year: number }) {
  const data = buildMonth(month, year)

  return (
    <div className="flex h-full w-full flex-col rounded-2xl bg-white p-3 shadow-[0_1px_2px_rgba(0,0,0,0.06)] select-none sm:p-6">
      {/* Tiêu đề */}
      <div className="flex min-w-0 items-baseline gap-2.5 px-1 pb-3 sm:gap-5 sm:pb-5">
        <h2 className="text-[26px] font-extrabold tracking-tight whitespace-nowrap text-brand-500 italic sm:text-5xl">
          Tháng {String(month).padStart(2, '0')}/{year}
        </h2>
        <span className="h-6 w-px self-center bg-stone-300 sm:h-9" />
        <span className="truncate text-sm font-semibold text-stone-500 italic sm:text-2xl">
          <span className="sm:hidden">{EN_MONTHS[month - 1].slice(0, 3)} {year}</span>
          <span className="hidden sm:inline">{EN_MONTHS[month - 1]} {year}</span>
        </span>
      </div>

      {/* Lưới lịch */}
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-stone-200">
        <div className="grid grid-cols-7">
          {WEEKDAYS.map((w, i) => (
            <div
              key={w.full}
              className={`py-1.5 text-center text-xs font-semibold text-white sm:py-2.5 sm:text-sm ${headerColor(i)} ${
                i < 6 ? 'border-r border-white/30' : ''
              }`}
            >
              <span className="sm:hidden">{w.short}</span>
              <span className="hidden sm:inline">{w.full}</span>
            </div>
          ))}
        </div>
        <div
          className="grid min-h-0 flex-1 grid-cols-7 [&>*:nth-last-child(-n+7)]:border-b-0"
          style={{ gridTemplateRows: `repeat(${data.weeks.length}, minmax(0, 1fr))` }}
        >
          {data.weeks.flat().map((cell, i) => (
            <Cell key={i} cell={cell} col={i % 7} />
          ))}
        </div>
      </div>
    </div>
  )
})
