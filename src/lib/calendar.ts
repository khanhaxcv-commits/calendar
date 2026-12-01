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
  /** Ngày thuộc tháng trước/sau, hiển thị mờ để lấp đầy lưới */
  outside: boolean
  isSunday: boolean
  isSaturday: boolean
  isDayOff: boolean
  isToday: boolean
}

export interface MonthData {
  month: number
  year: number
  /** 4–6 hàng × 7 cột, ô đầu/cuối có thể thuộc tháng liền kề */
  weeks: DayCell[][]
}

function daysInMonth(month: number, year: number): number {
  return new Date(year, month, 0).getDate()
}

export function buildMonth(month: number, year: number, today = new Date()): MonthData {
  const total = daysInMonth(month, year)
  // getDay(): 0 = CN … 6 = T7 → đổi về 0 = T2 … 6 = CN
  const firstWeekday = (new Date(year, month - 1, 1).getDay() + 6) % 7
  // Luôn ít nhất 5 hàng (vd. tháng 2 bắt đầu thứ 2 chỉ cần 4 hàng) để mọi tháng cùng khung; hàng thêm là ngày tháng sau
  const cellCount = Math.max(5, Math.ceil((firstWeekday + total) / 7)) * 7

  const cells: DayCell[] = []
  for (let i = 0; i < cellCount; i++) {
    // Ngày tương ứng với ô i; có thể thuộc tháng trước hoặc tháng sau
    const date = new Date(year, month - 1, 1 - firstWeekday + i)
    const d = date.getDate()
    const m = date.getMonth() + 1
    const y = date.getFullYear()
    const weekdayIndex = i % 7
    const lunar = solarToLunar(d, m, y)
    const next = new Date(y, m - 1, d + 1)
    const nextLunar = solarToLunar(next.getDate(), next.getMonth() + 1, next.getFullYear())
    const isEve = nextLunar.day === 1 && nextLunar.month === 1 && !nextLunar.leap
    const holidays = getHolidays(d, m, lunar, isEve)
    cells.push({
      day: d,
      month: m,
      year: y,
      weekdayIndex,
      lunar,
      holidays,
      outside: m !== month,
      isSunday: weekdayIndex === 6,
      isSaturday: weekdayIndex === 5,
      isDayOff: holidays.some((h) => h.dayOff),
      isToday: today.getDate() === d && today.getMonth() + 1 === m && today.getFullYear() === y,
    })
  }

  const weeks: DayCell[][] = []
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
