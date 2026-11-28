import { getHolidays, type Holiday } from './holidays'
import { solarToLunar, type LunarDate } from './lunar'

export const MIN_YEAR = 2025
export const MAX_YEAR = 2030

export interface DayCell {
  day: number
  month: number
  year: number
  /** 0 = Thứ 2 … 6 = Chủ nhật */
  weekdayIndex: number
  lunar: LunarDate
  holidays: Holiday[]
  isSunday: boolean
  isSaturday: boolean
  isDayOff: boolean
  isToday: boolean
}

export interface MonthData {
  month: number
  year: number
  /** 6 hàng × 7 cột tối đa; null = ô trống */
  weeks: (DayCell | null)[][]
}

function daysInMonth(month: number, year: number): number {
  return new Date(year, month, 0).getDate()
}

export function buildMonth(month: number, year: number, today = new Date()): MonthData {
  const total = daysInMonth(month, year)
  // getDay(): 0 = CN … 6 = T7 → đổi về 0 = T2 … 6 = CN
  const firstWeekday = (new Date(year, month - 1, 1).getDay() + 6) % 7

  const cells: (DayCell | null)[] = Array.from({ length: firstWeekday }, () => null)
  for (let d = 1; d <= total; d++) {
    const weekdayIndex = (firstWeekday + d - 1) % 7
    const lunar = solarToLunar(d, month, year)
    const next = new Date(year, month - 1, d + 1)
    const nextLunar = solarToLunar(next.getDate(), next.getMonth() + 1, next.getFullYear())
    const isEve = nextLunar.day === 1 && nextLunar.month === 1 && !nextLunar.leap
    const holidays = getHolidays(d, month, lunar, isEve)
    const isSunday = weekdayIndex === 6
    cells.push({
      day: d,
      month,
      year,
      weekdayIndex,
      lunar,
      holidays,
      isSunday,
      isSaturday: weekdayIndex === 5,
      isDayOff: holidays.some((h) => h.dayOff),
      isToday:
        today.getDate() === d && today.getMonth() + 1 === month && today.getFullYear() === year,
    })
  }
  while (cells.length % 7 !== 0) cells.push(null)

  const weeks: (DayCell | null)[][] = []
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7))
  return { month, year, weeks }
}

/** Chuỗi ngày âm hiển thị dưới ngày dương, ví dụ "23/11" hoặc "1/6N" (nhuận). */
export function formatLunar(l: LunarDate): string {
  return `${l.day}/${l.month}${l.leap ? 'N' : ''}`
}

/** Chuyển tháng: trả về null nếu vượt ngoài phạm vi năm hỗ trợ. */
export function shiftMonth(
  month: number,
  year: number,
  delta: number,
): { month: number; year: number } | null {
  const index = year * 12 + (month - 1) + delta
  const y = Math.floor(index / 12)
  const m = (index % 12) + 1
  if (y < MIN_YEAR || y > MAX_YEAR) return null
  return { month: m, year: y }
}
