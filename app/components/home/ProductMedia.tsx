import Image from "next/image";
import type { CategoryVisual } from "@/app/lib/product-media";
import { resolveProductImage } from "@/app/lib/product-media";
import type { Product } from "@/app/lib/types";

type ProductMediaProps = {
  product: Product;
  className?: string;
  priority?: boolean;
};

export default function ProductMedia({
  product,
  className = "",
  priority = false,
}: ProductMediaProps) {
  const media = resolveProductImage(product);

  if (media.kind === "image") {
    return (
      <Image
        src={media.src}
        alt={product.name}
        fill
        priority={priority}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
        className={`object-cover transition duration-700 ease-out group-hover:scale-105 ${className}`}
      />
    );
  }

  return (
    <CategoryIllustration
      visual={media.visual}
      title={product.name}
      className={className}
    />
  );
}

function CategoryIllustration({
  visual,
  title,
  className,
}: {
  visual: CategoryVisual;
  title: string;
  className?: string;
}) {
  return (
    <div
      className={`absolute inset-0 overflow-hidden ${className ?? ""}`}
      role="img"
      aria-label={`${title} — ${visual.label} preview`}
    >
      <div
        className="absolute inset-0 transition duration-700 group-hover:scale-105"
        style={{
          background: `linear-gradient(145deg, ${visual.from} 0%, ${visual.to} 55%, color-mix(in srgb, ${visual.to} 70%, #0b1220) 100%)`,
        }}
      />
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.28), transparent 40%), radial-gradient(circle at 80% 0%, rgba(255,255,255,0.16), transparent 35%)",
        }}
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <svg
          viewBox="0 0 120 120"
          className="h-[58%] w-[58%] text-white/90 drop-shadow-[0_12px_30px_rgba(0,0,0,0.25)] transition duration-700 group-hover:translate-y-[-4px]"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          aria-hidden
        >
          <MotifPaths motif={visual.motif} accent={visual.accent} />
        </svg>
      </div>
      <div className="absolute bottom-3 left-3 rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md">
        {visual.label}
      </div>
    </div>
  );
}

function MotifPaths({
  motif,
  accent,
}: {
  motif: CategoryVisual["motif"];
  accent: string;
}) {
  switch (motif) {
    case "device":
      return (
        <>
          <rect x="34" y="18" width="52" height="84" rx="8" />
          <rect x="42" y="28" width="36" height="52" rx="3" stroke={accent} />
          <circle cx="60" cy="90" r="3" fill="currentColor" stroke="none" />
        </>
      );
    case "fashion":
      return (
        <>
          <path d="M40 28h40l10 18-14 6v40H44V52L30 46l10-18Z" />
          <path d="M60 28v16" stroke={accent} />
        </>
      );
    case "home":
      return (
        <>
          <path d="M22 56 60 24l38 32v40H78V72H42v24H22V56Z" />
          <path d="M48 96V72h24v24" stroke={accent} />
        </>
      );
    case "beauty":
      return (
        <>
          <path d="M60 18c10 12 16 22 16 34a16 16 0 1 1-32 0c0-12 6-22 16-34Z" />
          <path d="M44 88h32M48 100h24" stroke={accent} />
        </>
      );
    case "book":
      return (
        <>
          <path d="M32 28a12 12 0 0 1 12-12h48v78H44a12 12 0 0 0-12 12V28Z" />
          <path d="M44 16v78" stroke={accent} />
        </>
      );
    case "sport":
      return (
        <>
          <circle cx="60" cy="60" r="34" />
          <path d="M60 26v68M28 48h64M28 72h64" stroke={accent} />
        </>
      );
    case "toy":
      return (
        <>
          <path d="M40 48V40a20 20 0 1 1 40 0v8" />
          <rect x="28" y="48" width="64" height="44" rx="12" />
          <circle cx="48" cy="70" r="5" fill={accent} stroke="none" />
          <circle cx="72" cy="70" r="5" fill={accent} stroke="none" />
        </>
      );
    case "grocery":
      return (
        <>
          <path d="M34 42h52l-6 54H40L34 42Z" />
          <path d="M46 28h28l6 14H40l6-14Z" stroke={accent} />
        </>
      );
    case "furniture":
      return (
        <>
          <path d="M28 62h64v28H28V62Z" />
          <path d="M38 38h44v24H38V38Z" stroke={accent} />
          <path d="M36 90v14M84 90v14" />
        </>
      );
    case "accessory":
      return (
        <>
          <path d="M36 40h48l6 18H30l6-18Z" />
          <path d="M30 58 36 96h48l6-38" />
          <path d="M48 40V32a12 12 0 1 1 24 0v8" stroke={accent} />
        </>
      );
    default:
      return (
        <>
          <circle cx="60" cy="60" r="28" />
          <path d="M60 40v40M40 60h40" stroke={accent} />
        </>
      );
  }
}
