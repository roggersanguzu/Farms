"use client";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { Header, Footer } from "@/components/site-shell";
import { useCart } from "@/components/cart-provider";
import { formatDemoPrice } from "@/lib/data";
export default function Page() {
  const { lines, setQuantity, remove } = useCart();
  const total = lines.reduce((n, l) => n + l.product.price * l.quantity, 0);
  return (
    <>
      <Header />
      <main>
        <section className="page-hero">
          <div>
            <span className="eyebrow">Wholesale enquiry basket</span>
            <h1>Build your farm order.</h1>
          </div>
          <p>
            Adjust quantities and continue to the enquiry form. Prices remain
            estimates until confirmed by Yasin Farms.
          </p>
        </section>
        <section className="content-section cart-layout">
          <div>
            {lines.length ? (
              lines.map((l) => (
                <article className="cart-line" key={l.product.slug}>
                  <div>
                    <Image fill src={l.product.image} alt={l.product.name} />
                  </div>
                  <section>
                    <small>
                      {l.product.category} · {l.product.size}
                    </small>
                    <h3>{l.product.name}</h3>
                    <p>
                      {formatDemoPrice(l.product.price)} / {l.product.unit}
                    </p>
                  </section>
                  <div className="quantity">
                    <button
                      onClick={() =>
                        setQuantity(l.product.slug, l.quantity - 1)
                      }
                    >
                      <Minus />
                    </button>
                    <b>{l.quantity}</b>
                    <button
                      onClick={() =>
                        setQuantity(l.product.slug, l.quantity + 1)
                      }
                    >
                      <Plus />
                    </button>
                  </div>
                  <strong>
                    {formatDemoPrice(l.product.price * l.quantity)}
                  </strong>
                  <button
                    className="remove"
                    onClick={() => remove(l.product.slug)}
                  >
                    <Trash2 />
                  </button>
                </article>
              ))
            ) : (
              <div className="empty-state">
                <h3>Your basket is ready for farm products</h3>
                <p>Browse the catalogue and add the quantities you need.</p>
                <Link className="cta" href="/products">
                  Browse products
                </Link>
              </div>
            )}
          </div>
          <aside className="cart-summary">
            <span className="eyebrow">Estimate</span>
            <h2>{formatDemoPrice(total)}</h2>
            <p>
              {lines.length} product lines · final price subject to confirmation
            </p>
            <Link
              className="cta"
          href={lines.length ? "/checkout" : "/products"}
            >
          {lines.length ? "Continue to checkout" : "Start browsing"}
            </Link>
          </aside>
        </section>
      </main>
      <Footer />
    </>
  );
}
