import { describe, expect, it } from 'vitest'
import { buildMonth } from './calendar'
import { solarToLunar } from './lunar'

const fmt = (d: number, m: number, y: number) => {
  const l = solarToLunar(d, m, y)
  return `${l.day}/${l.month}/${l.year}${l.leap ? 'N' : ''}`
}

describe('solarToLunar', () => {
  it('tháng 01/2027 (ảnh mẫu lệch 1 ngày, đã đối chiếu nguồn khác)', () => {
    expect(fmt(1, 1, 2027)).toBe('24/11/2026')
    expect(fmt(7, 1, 2027)).toBe('30/11/2026')
    expect(fmt(8, 1, 2027)).toBe('1/12/2026')
    expect(fmt(31, 1, 2027)).toBe('24/12/2026')
  })

  it('Tết Nguyên Đán các năm', () => {
    expect(fmt(29, 1, 2025)).toBe('1/1/2025')
    expect(fmt(17, 2, 2026)).toBe('1/1/2026')
    expect(fmt(6, 2, 2027)).toBe('1/1/2027')
    expect(fmt(26, 1, 2028)).toBe('1/1/2028')
    expect(fmt(13, 2, 2029)).toBe('1/1/2029')
    expect(fmt(2, 2, 2030)).toBe('1/1/2030')
  })

  it('tháng 6 nhuận năm 2025', () => {
    expect(fmt(25, 7, 2025)).toBe('1/6/2025N')
    expect(fmt(23, 8, 2025)).toBe('1/7/2025')
  })
})

describe('buildMonth', () => {
  it('tháng 01/2027 bắt đầu vào Thứ 6 và 1/1 là ngày nghỉ', () => {
    const m = buildMonth(1, 2027)
    expect(m.weeks[0].slice(0, 4)).toEqual([null, null, null, null])
    const first = m.weeks[0][4]!
    expect(first.day).toBe(1)
    expect(first.isDayOff).toBe(true)
    expect(first.holidays[0].name).toBe('Tết Dương Lịch')
    expect(m.weeks).toHaveLength(5)
  })

  it('đánh dấu Giao thừa 2027 (5/2/2027)', () => {
    const feb = buildMonth(2, 2027)
    const eve = feb.weeks.flat().find((c) => c?.day === 5)!
    expect(eve.holidays.map((h) => h.name)).toContain('Giao thừa')
  })
})
