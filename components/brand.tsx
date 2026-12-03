import Image from "next/image";
import Link from "next/link";

export function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <Link prefetch={false} className={footer ? "brand brand-footer" : "brand"} href="/" aria-label="My Room Holiday Homes Rental home">
      <Image
        className="brand-symbol"
        src="/brand/my-room-symbol.webp"
        alt=""
        width={116}
        height={100}
        unoptimized
        loading={footer ? "lazy" : "eager"}
      />
      <span className="brand-wordmark">
        <Image
          src="/brand/my-room-wordmark.webp"
          alt=""
          width={296}
          height={67}
          unoptimized
          loading={footer ? "lazy" : "eager"}
        />
        <span>Holiday Homes Rental</span>
      </span>
    </Link>
  );
}
