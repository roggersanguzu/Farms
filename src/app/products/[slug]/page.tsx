import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, PackageCheck, ShieldCheck, Truck } from "lucide-react";
import { SiteShell } from "@/components/site-shell";
import { AddToCart } from "@/components/add-to-cart";
import { formatDemoPrice, products } from "@/lib/data";
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <SiteShell>
      <div className="breadcrumbs">
        <Link href="/products">Products</Link>
        <ChevronRight />
        {p.category === "Animals" || p.category === "Birds" ? (
          <Link href={`/animals/${p.group}`}>{p.group}</Link>
        ) : (
          <Link href={`/${p.category.toLowerCase()}`}>{p.category}</Link>
        )}
        <ChevronRight />
        <span>{p.name}</span>
      </div>
      <section className="product-detail">
        <div className="detail-image">
          <Image fill priority src={p.image} alt={p.name} />
          <span>{p.status}</span>
        </div>
        <div className="detail-copy">
          <span className="eyebrow">
            {p.category} · {p.group.replaceAll("-", " ")}
          </span>
          <h1>{p.name}</h1>
          <p className="detail-description">{p.description}</p>
          <div className="detail-price">
            <small>Indicative SSP price</small>
            <strong>{formatDemoPrice(p.price)}</strong>
            <span>{p.unit}</span>
          </div>
          <div className="detail-facts">
            <span>
              <small>Size / pack</small>
              <b>{p.size}</b>
            </span>
            <span>
              <small>Minimum order</small>
              <b>{p.minOrder || 1}</b>
            </span>
            <span>
              <small>Availability</small>
              <b>{p.status}</b>
            </span>
          </div>
          <AddToCart product={p} />
          <p className="demo-warning">
            The farm confirms the specific animal or product, live availability,
            final SSP price and fulfilment timing before dispatch.
          </p>
          <div className="buyer-benefits">
            <span>
              <ShieldCheck />
              <b>Farm confirmed</b>
              <small>Before commitment</small>
            </span>
            <span>
              <PackageCheck />
              <b>Flexible quantity</b>
              <small>Wholesale ready</small>
            </span>
            <span>
              <Truck />
              <b>Delivery notes</b>
              <small>Add at checkout</small>
            </span>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
