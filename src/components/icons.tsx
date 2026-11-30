/**
 * Icon dùng Font Awesome Pro v7 (kiểu Light) — font nằm ở src/assets/fontawesome-pro-v7.
 * Kích thước chỉnh bằng font-size của className (ví dụ text-[17px]); màu theo chữ (currentColor).
 */
export type IconProps = { className?: string }

/** Icon FA theo tên (không kèm "fa-"), ví dụ <Fa name="phone" /> */
export function Fa({ name, className = '' }: IconProps & { name: string }) {
  return <i className={`fa-light fa-${name} ${className}`} aria-hidden />
}

export const PhoneIcon = (p: IconProps) => <Fa name="phone" {...p} />
export const GlobeIcon = (p: IconProps) => <Fa name="globe" {...p} />
export const MailIcon = (p: IconProps) => <Fa name="envelope" {...p} />
export const ClockIcon = (p: IconProps) => <Fa name="clock" {...p} />
export const PinIcon = (p: IconProps) => <Fa name="location-dot" {...p} />
export const TaxIcon = (p: IconProps) => <Fa name="file-invoice" {...p} />
export const NoteBookIcon = (p: IconProps) => <Fa name="notebook" {...p} />
export const AwardIcon = (p: IconProps) => <Fa name="award" {...p} />
