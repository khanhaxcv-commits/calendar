import { asset } from './asset'

/**
 * 12 máy photocopy trong public/copiersvn-products, mỗi tháng một máy (tháng 1 → phần tử đầu tiên).
 * Tên sản phẩm lấy từ tên file (bỏ phần đuôi).
 */
export interface Product {
  file: string
}

export const PRODUCTS: Product[] = [
  // Tháng 01
  { file: "Máy photocopy đen trắng Ricoh IM3000 - Ricoh IM3500 - Ricoh IM4000 - Ricoh IM5000 - Ricoh IM6000.png" },
  // Tháng 02
  { file: "Máy photocopy đen trắng Ricoh IM3010 - Ricoh IM3510 - Ricoh IM4510 - Ricoh IM5510 - Ricoh IM6010 - Ricoh IM7010.webp" },
  // Tháng 03
  { file: "Máy photocopy đen trắng Ricoh IM7000 - Ricoh IM8000 - Ricoh IM9000.jpg" },
  // Tháng 04
  { file: "Máy photocopy đen trắng Toshiba e-Studio 2028A - Toshiba e-Studio 2528A - Toshiba e-Studio 3028A - Toshiba e-Studio 3528A - Toshiba e-Studio 4528A- Toshiba e-Studio 5528A- Toshiba e-Studio 6528A.webp" },
  // Tháng 05
  { file: "Máy photocopy đen trắng Toshiba e-Studio 6529A - Toshiba e-Studio 7529A - Toshiba e-Studio 8529A.jpg" },
  // Tháng 06
  { file: "Máy photocopy màu Ricoh IMC2000 - Ricoh IMC2500 - Ricoh IMC3000 - Ricoh IMC3500 - Ricoh IMC4500 - Ricoh IMC6000.jpg" },
  // Tháng 07
  { file: "Máy photocopy màu Ricoh Pro5300S - Ricoh Pro5310S.webp" },
  // Tháng 08
  { file: "Máy photocopy màu Toshiba e-Studio 2525AC - Toshiba e-Studio 3025AC - Toshiba e-Studio 3525AC - Toshiba e-Studio 4525AC - Toshiba e-Studio 5525AC - Toshiba e-Studio 6525AC.png" },
  // Tháng 09
  { file: "Máy photocopy màu Toshiba e-Studio 6527AC - Toshiba e-Studio 7527AC.jpg" },
  // Tháng 10
  { file: "Máy Photocopy Màu Xerox PrimeLink C9070.jpg" },
  // Tháng 11
  { file: "Máy siêu tốc Riso ComColor 7150.jpg" },
  // Tháng 12
  { file: "Máy siêu tốc Riso SF5130.jpg" },
]

/** Sản phẩm của một tháng (1–12) */
export function productForMonth(month: number): { name: string; src: string } {
  const p = PRODUCTS[(month - 1 + PRODUCTS.length) % PRODUCTS.length]
  return {
    name: p.file.replace(/\.[^.]+$/, ''),
    src: asset(`/copiersvn-products/${encodeURIComponent(p.file)}`),
  }
}
