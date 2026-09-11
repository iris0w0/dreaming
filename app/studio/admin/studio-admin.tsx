"use client";

import { useEffect, useMemo, useState } from "react";
import { Download, Eye, Plus, RotateCcw, Save, Trash2 } from "lucide-react";
import ProductCard from "@/components/studio/ProductCard";
import { studioProducts, type StudioProduct } from "@/lib/studio";

const storageKey = "snugspell-catalog-drafts-v1";
const emptyProduct: StudioProduct = {
  id: "",
  name: "",
  slug: "",
  description: "",
  longDescription: "",
  priceSek: null,
  status: "draft",
  category: "handmade",
  image: "/images/art_works/art_7.png",
  galleryImages: [],
  paymentUrl: "",
  madeToOrder: false,
  shippingWeightKg: 1,
  materials: "",
  dimensions: "",
  productionTime: "",
  careInstructions: "",
  safetyNotice: "",
};

function safeSlug(value: string) {
  return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export default function StudioAdmin() {
  const [products, setProducts] = useState<StudioProduct[]>(studioProducts);
  const [selectedId, setSelectedId] = useState(studioProducts[0]?.id ?? "");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem(storageKey);
    if (!stored) return;
    try {
      const parsed = JSON.parse(stored) as StudioProduct[];
      if (Array.isArray(parsed)) {
        setProducts(parsed);
        setSelectedId(parsed[0]?.id ?? "");
      }
    } catch {
      window.localStorage.removeItem(storageKey);
    }
  }, []);

  const selected = useMemo(
    () => products.find((product) => product.id === selectedId) ?? products[0],
    [products, selectedId],
  );

  function updateProduct(patch: Partial<StudioProduct>) {
    if (!selected) return;
    setSaved(false);
    setProducts((current) => current.map((product) => product.id === selected.id ? { ...product, ...patch } : product));
  }

  function addProduct() {
    const id = `draft-${Date.now()}`;
    const next = { ...emptyProduct, id, name: "Untitled product", slug: id };
    setProducts((current) => [...current, next]);
    setSelectedId(id);
    setSaved(false);
  }

  function deleteProduct() {
    if (!selected || !window.confirm(`Delete the local draft “${selected.name}”?`)) return;
    const next = products.filter((product) => product.id !== selected.id);
    setProducts(next);
    setSelectedId(next[0]?.id ?? "");
    setSaved(false);
  }

  function saveDrafts() {
    window.localStorage.setItem(storageKey, JSON.stringify(products));
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1800);
  }

  function resetDrafts() {
    if (!window.confirm("Replace local drafts with the catalog currently published in the project?")) return;
    window.localStorage.removeItem(storageKey);
    setProducts(studioProducts);
    setSelectedId(studioProducts[0]?.id ?? "");
  }

  function exportCatalog() {
    const blob = new Blob([JSON.stringify(products, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "studio-products.json";
    anchor.click();
    URL.revokeObjectURL(url);
  }

  return (
    <main className="studio-admin-page">
      <header className="studio-admin-title">
        <div><p className="studio-kicker">Local catalog workspace</p><h1>Product manager</h1></div>
        <div className="studio-admin-actions">
          <button onClick={resetDrafts}><RotateCcw size={17} /> Reset</button>
          <button onClick={exportCatalog}><Download size={17} /> Export JSON</button>
          <button className="primary" onClick={saveDrafts}><Save size={17} /> {saved ? "Saved" : "Save drafts"}</button>
        </div>
      </header>

      <aside className="studio-admin-notice">
        <strong>How publishing works:</strong> edits are saved only in this browser. When a listing is ready, export the catalog, replace <code>content/studio-products.json</code> in the project, then commit and push it to GitHub for Vercel to publish. Keep customer and payment data out of this manager. Packed weight is reserved for address-based shipping at checkout; no postage price is shown publicly.
      </aside>

      <div className="studio-admin-layout">
        <aside className="studio-admin-list">
          <div className="studio-admin-list-heading"><h2>Products</h2><button onClick={addProduct} aria-label="Add product"><Plus size={18} /></button></div>
          {products.map((product) => (
            <button className={product.id === selected?.id ? "active" : ""} key={product.id} onClick={() => setSelectedId(product.id)}>
              <span>{product.name || "Untitled product"}</span><small>{product.status}</small>
            </button>
          ))}
          {!products.length && <p className="studio-admin-empty">No products yet.</p>}
        </aside>

        {selected ? (
          <section className="studio-admin-editor">
            <div className="studio-admin-panel-heading"><div><p className="studio-kicker">Edit draft</p><h2>{selected.name}</h2></div><button className="danger" onClick={deleteProduct}><Trash2 size={17} /> Delete</button></div>
            <div className="studio-form-grid">
              <label>Product name<input value={selected.name} onChange={(event) => { const name = event.target.value; updateProduct({ name, slug: safeSlug(name) || selected.slug }); }} /></label>
              <label>URL slug<input value={selected.slug} onChange={(event) => updateProduct({ slug: safeSlug(event.target.value) })} /></label>
              <label>Status<select value={selected.status} onChange={(event) => updateProduct({ status: event.target.value as StudioProduct["status"] })}><option value="draft">Draft</option><option value="coming-soon">Coming soon</option><option value="available">Available</option><option value="sold-out">Sold out</option></select></label>
              <label>Price in SEK<input type="number" min="0" value={selected.priceSek ?? ""} placeholder="Leave blank until confirmed" onChange={(event) => updateProduct({ priceSek: event.target.value ? Number(event.target.value) : null })} /></label>
              <label>Packed weight in kg<input type="number" min="0.01" max="5" step="0.01" value={selected.shippingWeightKg ?? 1} onChange={(event) => updateProduct({ shippingWeightKg: Number(event.target.value) || 1 })} /></label>
              <label className="wide">Card description<textarea rows={3} value={selected.description} onChange={(event) => updateProduct({ description: event.target.value })} /><small>A short summary used in shop cards.</small></label>
              <label className="wide">Full product description<textarea rows={6} value={selected.longDescription ?? ""} onChange={(event) => updateProduct({ longDescription: event.target.value })} /><small>Shown at the top of the product detail page.</small></label>
              <label className="wide">Image path or URL<input value={selected.image} onChange={(event) => updateProduct({ image: event.target.value })} /><small>Use a file in the public folder beginning with /, or a complete https:// image URL.</small></label>
              <label className="wide">Gallery images<textarea rows={4} value={(selected.galleryImages ?? []).join("\n")} placeholder={"/images/product-side.jpg\n/images/product-detail.jpg"} onChange={(event) => updateProduct({ galleryImages: event.target.value.split("\n").map((value) => value.trim()).filter(Boolean) })} /><small>One public image path or complete image URL per line.</small></label>
              <label>Materials<textarea rows={3} value={selected.materials ?? ""} onChange={(event) => updateProduct({ materials: event.target.value })} /></label>
              <label>Dimensions<textarea rows={3} value={selected.dimensions ?? ""} onChange={(event) => updateProduct({ dimensions: event.target.value })} /></label>
              <label>Preparation time<textarea rows={3} value={selected.productionTime ?? ""} onChange={(event) => updateProduct({ productionTime: event.target.value })} /></label>
              <label>Care instructions<textarea rows={3} value={selected.careInstructions ?? ""} onChange={(event) => updateProduct({ careInstructions: event.target.value })} /></label>
              <label className="wide">Product safety notice<textarea rows={4} value={selected.safetyNotice ?? ""} onChange={(event) => updateProduct({ safetyNotice: event.target.value })} /><small>Confirm warnings for the exact materials, components, and intended use before publishing.</small></label>
              <label className="wide">Stripe Payment Link or marketplace URL<input type="url" value={selected.paymentUrl ?? ""} placeholder="https://buy.stripe.com/..." onChange={(event) => updateProduct({ paymentUrl: event.target.value })} /></label>
              <label className="studio-checkbox"><input type="checkbox" checked={Boolean(selected.madeToOrder)} onChange={(event) => updateProduct({ madeToOrder: event.target.checked })} /> Made to order</label>
            </div>
          </section>
        ) : <section className="studio-admin-editor studio-admin-empty">Add a product to start drafting.</section>}

        <aside className="studio-admin-preview">
          <div className="studio-admin-panel-heading"><div><p className="studio-kicker"><Eye size={14} /> Live preview</p><h2>Shop card</h2></div></div>
          {selected && <ProductCard product={selected} />}
        </aside>
      </div>
    </main>
  );
}
