import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, PackageCheck, ShieldCheck, Truck } from "lucide-react";
import { SiteShell } from "@/components/site-shell";
import { AddToCart } from "@/components/add-to-cart";
import { formatDemoPrice, products, type CatalogueItem } from "@/lib/data";
type ApiProduct={slug:string;name:string;description?:string;status:string;unit:string;price?:{amount?:number};minimumOrderQuantity?:number;images?:{url:string}[];category?:{name?:string;slug?:string};attributes?:Record<string,string>};
async function managedProduct(slug:string):Promise<CatalogueItem|null>{try{const base=process.env.NEXT_PUBLIC_API_URL||"http://localhost:5000/api/v1";const response=await fetch(`${base}/products/slug/${encodeURIComponent(slug)}`,{cache:"no-store"});if(!response.ok)return null;const item=(await response.json()).data as ApiProduct;const key=`${item.category?.name||""} ${item.category?.slug||""}`.toLowerCase();const category:CatalogueItem["category"]=key.includes("pineapple")?"Pineapples":key.includes("honey")?"Honey":key.includes("bird")?"Birds":"Animals";const fallback=products.find(x=>x.category===category);return{slug:item.slug,name:item.name,category,group:item.attributes?.group||item.category?.slug||category.toLowerCase(),size:item.attributes?.size||"Standard",unit:item.unit,status:item.status==="ACTIVE"?"Available":"Seasonal",price:Number(item.price?.amount||0)/1000,image:item.images?.[0]?.url||fallback?.image||"https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80",description:item.description||"Published by the Yasin Farms management team.",minOrder:item.minimumOrderQuantity||1}}catch{return null}}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = await managedProduct(slug) || products.find((x) => x.slug === slug);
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
