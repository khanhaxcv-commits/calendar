import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { pageLabel, type Side } from '../lib/design'
import { CalendarSheet } from './CalendarSheet'

/**
 * Xuất trang lịch đang xem ra PDF: dựng lại đúng trang đó (bản ngang, đúng mặt đang xem) trong một khung ẩn,
 * rồi mở hộp thoại in của trình duyệt — chọn "Lưu dưới dạng PDF". Khổ giấy 21 × 16 cm do index.css (@media print) quy định.
 * PDF là vector (chữ chọn được, không bị mờ).
 */

/** Tỉ lệ thu tờ lịch 1114 px thiết kế về 21 cm (≈ 793,7 px) — hơi nhỏ hơn để không tràn sang trang thứ hai */
const PRINT_SCALE = 0.712

function waitForImages(root: HTMLElement): Promise<void> {
  const pending = [...root.querySelectorAll('img')].map((img) =>
    img.complete ? Promise.resolve() : new Promise<void>((resolve) => { img.onload = img.onerror = () => resolve() }),
  )
  return Promise.all([...pending, document.fonts?.ready]).then(() => undefined)
}

export function PrintSheet({ page, side }: { page: number; side: Side }) {
  useEffect(() => {
    const root = document.getElementById('print-root')
    if (!root) return
    const oldTitle = document.title
    const restore = () => {
      document.title = oldTitle
      window.removeEventListener('afterprint', restore)
    }
    let cancelled = false
    waitForImages(root).then(() => {
      if (cancelled) return
      // Tên file PDF mặc định lấy từ tiêu đề trang
      document.title = `Lich 2027 - ${pageLabel(page).replace('/', '-')} - ${side === 'front' ? 'mat truoc' : 'mat sau'}`
      window.addEventListener('afterprint', restore)
      requestAnimationFrame(() => requestAnimationFrame(() => window.print()))
    })
    return () => {
      cancelled = true
      restore()
    }
  }, [page, side])

  return createPortal(
    <div id="print-root">
      <CalendarSheet page={page} variant="desktop" side={side} scale={PRINT_SCALE} />
    </div>,
    document.body,
  )
}
