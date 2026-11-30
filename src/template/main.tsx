import { createRoot } from 'react-dom/client'
import '../index.css'
import type { Variant } from '../components/MonthCalendar'
import type { Side } from '../lib/design'
import { Artwork } from './Artwork'

/**
 * Trang dựng ảnh nền: /design/template.html?v=desktop|mobile&side=front|back&guide=1
 * Chụp phần tử [data-artwork] ở tỉ lệ 3x sẽ ra đúng file public/templates/*.png
 */
const params = new URLSearchParams(location.search)
const variant: Variant = params.get('v') === 'mobile' ? 'mobile' : 'desktop'
const side: Side = params.get('side') === 'back' ? 'back' : 'front'
const guide = params.has('guide')
const month = Number(params.get('month')) || 1

createRoot(document.getElementById('root')!).render(
  <div style={{ padding: 24, background: '#ddd', minHeight: '100vh' }}>
    <Artwork variant={variant} side={side} guide={guide} month={month} />
  </div>,
)
