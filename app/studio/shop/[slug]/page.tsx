import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, PackageCheck } from "lucide-react";
import { getStudioProduct, studioProducts } from "@/lib/studio";
import { notFound } from "next/navigation";

type ProductPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return studioProducts.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const product = getStudioProduct((await params).slug);
  return product
    ? { title: product.name, description: product.description }
    : { title: "Product not found" };
}

function ProductImage({ src, alt, priority = false }: { src: string; alt: string; priority?: boolean }) {
  if (/^https?:\/\//.test(src)) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={alt} />;
  }
  return <Image src={src} alt={alt} fill priority={priority} sizes="(max-width: 900px) 92vw, 48vw" />;
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const product = getStudioProduct((await params).slug);
  if (!product || product.status === "draft") notFound();

  const gallery = product.galleryImages?.length ? product.galleryImages : [product.image];
  const purchasable = product.status === "available" && Boolean(product.paymentUrl);
  const details = [
    ["Materials", product.materials],
    ["Dimensions", product.dimensions],
    ["Preparation", product.productionTime],
    ["Care", product.careInstructions],
    ["Safety", product.safetyNotice],
  ].filter((detail): detail is [string, string] => Boolean(detail[1]));

  return (
    <main className="studio-inner-page studio-product-page">
      <Link className="studio-back-link" href="/studio/shop"><ArrowLeft size={17} /> Back to collection</Link>
      <section className="studio-product-detail">
        <div className="studio-product-gallery">
          <div className="studio-product-main-image">
            <ProductImage src={product.image} alt={product.name} priority />
          </div>
          {gallery.length > 1 && (
            <div className="studio-product-thumbnails">
              {gallery.map((image, index) => (
                <div key={`${image}-${index}`}><ProductImage src={image} alt={`${product.name}, view ${index + 1}`} /></div>
              ))}
            </div>
          )}
        </div>

        <div className="studio-product-detail-copy">
          <p className="studio-kicker">{product.madeToOrder ? "Made to order" : "Small edition"}</p>
          <h1>{product.name}</h1>
          <p className="studio-product-detail-price">{product.priceSek ? `${product.priceSek} SEK` : "Price announced at launch"}</p>
          <p className="studio-product-detail-lede">{product.longDescription || product.description}</p>

          {details.length > 0 && (
            <dl className="studio-product-specs">
              {details.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
            </dl>
          )}

          <aside className="studio-address-shipping-note">
            <PackageCheck size={22} />
            <span><strong>Delivery price is calculated at checkout.</strong> Enter the delivery address there to see the available PostNord option and exact charge before payment.</span>
          </aside>

          {purchasable ? (
            <a className="studio-button studio-button-primary" href={product.paymentUrl} target="_blank" rel="noreferrer">
              Continue to secure checkout <ArrowUpRight size={17} />
            </a>
          ) : (
            <p className="studio-not-for-sale">This preview is not yet available to order.</p>
          )}
        </div>
      </section>
    </main>
  );
}
