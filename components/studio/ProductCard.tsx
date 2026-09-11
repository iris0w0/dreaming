import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { StudioProduct } from "@/lib/studio";

const statusText: Record<StudioProduct["status"], string> = {
  draft: "Draft",
  "coming-soon": "Coming soon",
  available: "Available",
  "sold-out": "Sold out",
};

export default function ProductCard({ product }: { product: StudioProduct }) {
  const purchasable = product.status === "available" && Boolean(product.paymentUrl);
  const isRemoteImage = /^https?:\/\//.test(product.image);
  return (
    <article className="studio-product-card">
      <div className="studio-product-image">
        {isRemoteImage ? (
          // Remote URLs entered in the catalog manager remain previewable without
          // broadening Next.js image-host permissions.
          // eslint-disable-next-line @next/next/no-img-element
          <img src={product.image} alt={product.name} />
        ) : (
          <Image src={product.image} alt={product.name} fill sizes="(max-width: 760px) 92vw, 31vw" />
        )}
        <span className="studio-product-status">{statusText[product.status]}</span>
      </div>
      <div className="studio-product-copy">
        <div>
          <p className="studio-kicker">{product.madeToOrder ? "Made to order" : "Small edition"}</p>
          <h3>{product.name}</h3>
        </div>
        <p>{product.description}</p>
        <Link className="studio-product-details-link" href={`/studio/shop/${product.slug}`}>
          View product details <ArrowUpRight size={16} />
        </Link>
        <div className="studio-product-meta">
          <span>{product.priceSek ? `${product.priceSek} SEK` : "Price announced at launch"}</span>
          {purchasable ? (
            <a href={product.paymentUrl} target="_blank" rel="noreferrer">
              Buy securely <ArrowUpRight size={16} />
            </a>
          ) : (
            <span className="studio-muted">Not yet for sale</span>
          )}
        </div>
      </div>
    </article>
  );
}
