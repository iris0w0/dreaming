import Link from "next/link";
import { ArrowRight, BadgeCheck, PackageCheck, ShieldCheck, Sparkles } from "lucide-react";
import ProductCard from "@/components/studio/ProductCard";
import { publicStudioProducts, studioDetails } from "@/lib/studio";

export const metadata = {
  title: "Shop preview",
  description: "Preview handmade small editions from Snugspell Studio.",
};

export default function ShopPage() {
  return (
    <main className="studio-inner-page">
      <section className="studio-shop-intro">
        <div>
          <p className="studio-kicker"><Sparkles size={15} /> The first drop is taking shape</p>
          <h1>The shop is<br />almost cosy.</h1>
        </div>
        <div className="studio-shop-note">
          <p>
            These pieces are a preview, not active listings. Prices, production time, safety information, and a secure checkout link will appear on every item before sales open.
          </p>
          <a href={studioDetails.instagram} target="_blank" rel="noreferrer">Follow the launch <ArrowRight size={17} /></a>
        </div>
      </section>

      <section className="studio-shop-grid" aria-label="Collection preview">
        {publicStudioProducts.map((product) => <ProductCard product={product} key={product.id} />)}
      </section>

      <section className="studio-checkout-explainer" aria-labelledby="checkout-heading">
        <div>
          <p className="studio-kicker">Simple, secure checkout</p>
          <h2 id="checkout-heading">Made here. Paid securely elsewhere.</h2>
          <p>
            When the shop opens, each available item can link to a Stripe-hosted checkout. After the customer enters a delivery address, checkout will show the available delivery option and final shipping charge before payment.
          </p>
        </div>
        <ul>
          <li><ShieldCheck size={22} /><span><strong>Secure payment</strong>Card details never pass through this website.</span></li>
          <li><PackageCheck size={22} /><span><strong>European delivery</strong>Available countries and rates shown at checkout.</span></li>
          <li><BadgeCheck size={22} /><span><strong>Clear product details</strong>Materials, timing, care, and safety listed before purchase.</span></li>
        </ul>
      </section>

      <section className="studio-policy-strip">
        <p>Before ordering, please read the studio’s shipping, returns, and sales terms.</p>
        <Link href="/studio/policies">Read shop policies <ArrowRight size={17} /></Link>
      </section>
    </main>
  );
}
