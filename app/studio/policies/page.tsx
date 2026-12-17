import { AlertCircle, ArrowUpRight } from "lucide-react";
import { studioDetails } from "@/lib/studio";

export const metadata = {
  title: "Shipping & shop policies",
  description: "Shipping, returns, terms, product information, and privacy for Snugspell Studio.",
  alternates: { canonical: "/studio/policies" },
};

const legalMissing = Object.values({
  legalName: studioDetails.legalName,
  organisationNumber: studioDetails.organisationNumber,
  email: studioDetails.email,
  returnAddress: studioDetails.returnAddress,
}).some((value) => value.startsWith("["));

export default function PoliciesPage() {
  return (
    <main className="studio-inner-page studio-policies-page">
      <section className="studio-legal-hero">
        <p className="studio-kicker">Plain-language shop information</p>
        <h1>Shipping & policies</h1>
        <p>Last reviewed: 8 December 2026</p>
      </section>

      {legalMissing && (
        <aside className="studio-draft-warning" role="note">
          <AlertCircle size={22} />
          <div><strong>Checkout is not ready to enable.</strong> The owner must add the registered business name, organisation number, customer-service email, and return address below before accepting orders.</div>
        </aside>
      )}

      <nav className="studio-policy-nav" aria-label="Policy sections">
        <a href="#shipping">Shipping</a>
        <a href="#returns">Returns</a>
        <a href="#terms">Sales terms</a>
        <a href="#products">Product notice</a>
        <a href="#privacy">Privacy</a>
      </nav>

      <div className="studio-policy-layout">
        <article className="studio-policy-content">
          <section id="shipping">
            <p className="studio-kicker">01 · Delivery</p>
            <h2>Shipping across Europe</h2>
            <p>Orders and commissions are placed through my <a className="studio-inline-link" href={studioDetails.shopUrl} target="_blank" rel="noreferrer">Artist Alley shop</a>. Snugspell Studio ships from Stockholm, Sweden, to Sweden and the European destinations shown there. If a country is not offered, I can’t currently accept an order for it.</p>
            <h3>Processing and delivery</h3>
            <p>Each listing states whether an item is ready to ship or made to order, together with its estimated preparation time. A delivery estimate and price will be displayed before payment. Delays caused by carriers, customs, extreme weather, or incorrect address information can fall outside the studio’s control, but I will help investigate.</p>
            <h3>Charges, tracking, and customs</h3>
            <p>Shipping is charged separately unless a listing says otherwise. The delivery price is shown at checkout for the customer’s destination. No shipping charge is added before it is shown and accepted. Tracking is included when supported by the selected service.</p>
            <p>Orders sent to European countries outside the EU may incur import VAT, duties, or handling charges collected by local authorities or the carrier; these are the customer’s responsibility unless checkout explicitly says they are prepaid.</p>
            <h3>Damage or loss</h3>
            <p>Please contact me promptly with the order reference and clear photos of the item and packaging. Snugspell Studio remains responsible for the parcel until it is delivered when the studio selected the carrier.</p>
          </section>

          <section id="returns">
            <p className="studio-kicker">02 · Cancelling & returns</p>
            <h2>Cancellations, returns, and faulty goods</h2>
            <h3>Cancelling an order</h3>
            <p>You can cancel an order and get a full refund until I start making it, or, for a ready-made item, until it has been shipped. Contact me at <a className="studio-inline-link" href={`mailto:${studioDetails.email}`}>{studioDetails.email}</a> or message me on Artist Alley.</p>
            <h3>Commissions and custom work</h3>
            <p>Commissions and other items made to your specifications or clearly personalised, such as a crocheted version of a character you choose, are not covered by the 14-day right of withdrawal. Once I have started making a custom piece, it can’t be cancelled or returned because you changed your mind. This doesn’t affect your rights if the item is faulty or not as described.</p>
            <h3>Ready-made items</h3>
            <p>For ready-made items that are not personalised, you have 14 days from receiving the goods to tell me that you want to withdraw from the purchase, without giving a reason. After telling me, return the item within 14 days. Please contact me before sending anything back.</p>
            <p>Unless the item is faulty or we agree otherwise, you pay the return shipping. Pack returned goods safely and handle them only as much as needed to inspect them; I may deduct for reduced value caused by further handling. I refund eligible payments, including the cheapest standard delivery option offered, within 14 days of your withdrawal notice. I may wait until the item arrives back or you send proof of return.</p>
            <h3>Faulty or incorrect items</h3>
            <p>If an item is faulty, damaged, or not as described, contact me with the order details so that I can offer an appropriate remedy. This applies to custom work too. EU consumers have a minimum two-year legal guarantee for faulty goods, and national law may provide longer protection.</p>
          </section>

          <section id="terms">
            <p className="studio-kicker">03 · Contract</p>
            <h2>Terms of sale</h2>
            <p><strong>Seller:</strong> {studioDetails.legalName}, organisation number {studioDetails.organisationNumber}, VAT number {studioDetails.vatNumber}, based in {studioDetails.location}. Customer service: {studioDetails.email}. Return address: {studioDetails.returnAddress}.</p>
            <p>Listings describe the item’s main characteristics, total price including applicable VAT, available delivery methods, and any extra charges. Images are illustrative; handmade items can have small variations that do not affect their intended function. An order becomes binding when payment is completed and an order confirmation is issued, subject to stock and payment verification.</p>
            <p>If an obvious pricing or inventory error prevents fulfilment, I will contact the customer and refund any payment. Unless another time is agreed, goods will be delivered without undue delay and no later than 30 days after the contract is made.</p>
            <p>These terms do not limit mandatory consumer rights. Swedish law applies, while consumers retain any mandatory protection available in their country of residence. Please contact me first so I can try to resolve a complaint.</p>
          </section>

          <section id="products">
            <p className="studio-kicker">04 · Handmade goods</p>
            <h2>Product and safety notice</h2>
            <p>Materials, dimensions, care instructions, intended use, manufacturer information, and any relevant warnings will be included on each active listing. Colours and scale can appear different on screens. Small variations are part of handmade production, but the delivered item must still match its description.</p>
            <p>Unless a listing expressly identifies and labels an item as a toy, handmade character pieces are decorative collectibles and are not intended for children. Items with small parts, fibres, wire, safety eyes, magnets, or detachable accessories can present choking or other hazards. Keep them away from babies, young children, and pets. Follow the specific warning supplied with the product.</p>
          </section>

          <section id="privacy">
            <p className="studio-kicker">05 · Personal data</p>
            <h2>Privacy notice</h2>
            <p>{studioDetails.legalName} is the controller for personal data used to answer enquiries and fulfil orders. Depending on how you interact with the shop, I may process your name, contact details, delivery and billing address, order details, correspondence, and payment status. The website does not receive or store full card details.</p>
            <p>I use this information to perform the sales contract, meet accounting and legal obligations, prevent fraud, and respond to legitimate customer-service needs. Necessary data may be shared with payment providers, delivery carriers, hosting providers, professional advisers, and authorities where legally required. Each provider handles data under its own responsibilities and terms.</p>
            <p>Order and accounting records are retained for the period required by Swedish law; enquiries are kept only as long as needed for the relevant purpose. You may request access, correction, deletion, restriction, portability, or object to certain processing where applicable. Contact <a className="studio-inline-link" href={`mailto:${studioDetails.email}`}>{studioDetails.email}</a>. You may also complain to the Swedish Authority for Privacy Protection (IMY) or your local supervisory authority.</p>
            <p>This site uses Vercel Speed Insights to collect anonymous performance measurements such as route, browser, device type, country, and web-vital timing. It is not designed to identify a visitor or reconstruct a browsing session. Checkout and marketplace links lead to third-party services with their own privacy notices.</p>
          </section>
        </article>

        <aside className="studio-policy-aside">
          <p className="studio-kicker">Seller details</p>
          <dl>
            <div><dt>Trading name</dt><dd>{studioDetails.name}</dd></div>
            <div><dt>Legal name</dt><dd>{studioDetails.legalName}</dd></div>
            <div><dt>Organisation no.</dt><dd>{studioDetails.organisationNumber}</dd></div>
            <div><dt>Location</dt><dd>{studioDetails.location}</dd></div>
            <div><dt>VAT no.</dt><dd>{studioDetails.vatNumber}</dd></div>
            <div><dt>Email</dt><dd><a href={`mailto:${studioDetails.email}`}>{studioDetails.email}</a></dd></div>
            <div><dt>Return address</dt><dd>{studioDetails.returnAddress}</dd></div>
          </dl>
          <a href={studioDetails.instagram} target="_blank" rel="noreferrer">Studio updates <ArrowUpRight size={15} /></a>
          <a href={studioDetails.shopUrl} target="_blank" rel="noreferrer">Artist Alley shop <ArrowUpRight size={15} /></a>
        </aside>
      </div>
    </main>
  );
}
