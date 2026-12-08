import Image from 'next/image'

export default function BrandMark({ size = 34 }: { size?: number }) {
  return (
    <span className="official-logo" style={{ width: size, height: size }} aria-hidden="true">
      <Image src="/logo.png" alt="" width={size} height={size} unoptimized />
    </span>
  )
}
