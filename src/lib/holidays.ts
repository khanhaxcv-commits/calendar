import type { LunarDate } from './lunar'

export interface Holiday {
  name: string
  /** Ngày nghỉ lễ chính thức → số ngày hiển thị màu đỏ */
  dayOff: boolean
}

type HolidayMap = Record<string, Holiday>

/** Ngày lễ theo dương lịch, khóa "ngày/tháng". */
const SOLAR_HOLIDAYS: HolidayMap = {
  '1/1': { name: 'Tết Dương Lịch', dayOff: true },
  '3/2': { name: 'Thành lập Đảng', dayOff: false },
  '14/2': { name: 'Lễ Tình nhân', dayOff: false },
  '8/3': { name: 'Quốc tế Phụ nữ', dayOff: false },
  '30/4': { name: 'Giải phóng miền Nam', dayOff: true },
  '1/5': { name: 'Quốc tế Lao động', dayOff: true },
  '19/5': { name: 'Sinh nhật Bác Hồ', dayOff: false },
  '1/6': { name: 'Quốc tế Thiếu nhi', dayOff: false },
  '27/7': { name: 'Thương binh Liệt sĩ', dayOff: false },
  '2/9': { name: 'Quốc khánh', dayOff: true },
  '20/10': { name: 'Phụ nữ Việt Nam', dayOff: false },
  '20/11': { name: 'Nhà giáo Việt Nam', dayOff: false },
  // Ngày Văn hóa Việt Nam: nghỉ hưởng nguyên lương từ 2026 (Nghị quyết 28/2026/QH16, hiệu lực 01/7/2026)
  '24/11': { name: 'Văn hóa Việt Nam', dayOff: true },
  '22/12': { name: 'Thành lập QĐND', dayOff: false },
  '24/12': { name: 'Giáng sinh', dayOff: false },
}

/** Ngày lễ theo âm lịch (không áp dụng cho tháng nhuận), khóa "ngày/tháng". */
const LUNAR_HOLIDAYS: HolidayMap = {
  '1/1': { name: 'Tết Nguyên Đán', dayOff: true },
  '2/1': { name: 'Mùng 2 Tết', dayOff: true },
  '3/1': { name: 'Mùng 3 Tết', dayOff: true },
  '15/1': { name: 'Rằm tháng Giêng', dayOff: false },
  '10/3': { name: 'Giỗ Tổ Hùng Vương', dayOff: true },
  '15/4': { name: 'Lễ Phật Đản', dayOff: false },
  '5/5': { name: 'Tết Đoan Ngọ', dayOff: false },
  '15/7': { name: 'Lễ Vu Lan', dayOff: false },
  '15/8': { name: 'Tết Trung Thu', dayOff: false },
  '23/12': { name: 'Ông Công Ông Táo', dayOff: false },
}

/**
 * Trả về các ngày lễ của một ngày.
 * `isLunarNewYearEve` = ngày cuối cùng của năm âm lịch (Giao thừa), do tháng Chạp có thể 29 hoặc 30 ngày.
 */
export function getHolidays(
  solarDay: number,
  solarMonth: number,
  lunar: LunarDate,
  isLunarNewYearEve: boolean,
): Holiday[] {
  const result: Holiday[] = []
  const solar = SOLAR_HOLIDAYS[`${solarDay}/${solarMonth}`]
  if (solar) result.push(solar)
  if (!lunar.leap) {
    const l = LUNAR_HOLIDAYS[`${lunar.day}/${lunar.month}`]
    if (l) result.push(l)
  }
  if (isLunarNewYearEve) result.push({ name: 'Giao thừa', dayOff: true })
  return result
}
