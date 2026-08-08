"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Bell,
  FileText,
  PackageOpen,
  ShoppingBasket,
  Wallet,
  RefreshCw,
} from "lucide-react";
import { PortalShell } from "./portal-shell";
import { useCart } from "./cart-provider";
import { formatDemoPrice } from "@/lib/data";
import { api } from "@/lib/api";
import { AccountSettings } from "./account-settings";
type BuyerOrder = {
  _id: string;
  orderNumber: string;
  status: string;
  paymentStatus: string;
  total: number | null;
  createdAt: string;
  items: {name:string;quantity:number;unit?:string}[];
  statusHistory: {status:string;changedAt:string;note?:string}[];
};
export function BuyerDashboard() {
  const { lines, count } = useCart();
  const [orders, setOrders] = useState<BuyerOrder[]>([]);
  const [ordersError,setOrdersError]=useState("");
  const [account,setAccount]=useState<{invoices:{_id:string;invoiceNumber:string;status:string;total:number}[];payments:{_id:string;reference?:string;status:string;amount:number}[];notifications:{_id:string;title:string;message:string;readAt?:string}[]}>({invoices:[],payments:[],notifications:[]});
  async function loadOrders(){try{setOrdersError("");setOrders(await api<BuyerOrder[]>("/orders/mine"))}catch(cause){setOrdersError(cause instanceof Error?cause.message:"Orders could not be loaded")}}
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void loadOrders();
    api<typeof account>("/buyer/account").then(setAccount).catch(()=>undefined);
  }, []);
  return (
    <PortalShell role="buyer">
      <main className="dashboard">
        <div className="dashboard-title">
          <div>
            <span className="eyebrow">Buyer workspace</span>
            <h1>Your farm purchasing</h1>
            <p>
              Prepare enquiries, monitor confirmed orders, and keep purchasing
              documents together.
            </p>
          </div>
          <div className="dashboard-actions">
            <Link className="portal-cta secondary" href="/products">Browse products</Link>
            {lines.length > 0 && <Link className="portal-cta" href="/checkout">Submit basket order</Link>}
          </div>
        </div>
        <section className="metric-grid">
          <Metric
            icon={<ShoppingBasket />}
            label="Basket quantity"
            value={count}
          />
          <Metric
            icon={<PackageOpen />}
            label="Active orders"
            value={
              orders.filter(
                (x) =>
                  !["DELIVERED", "COMPLETED", "CANCELLED"].includes(x.status),
              ).length
            }
          />
          <Metric icon={<FileText />} label="Invoices" value="0" />
          <Metric
            icon={<Wallet />}
            label="Outstanding"
            value={`SSP ${orders
              .filter((x) => x.paymentStatus !== "PAID")
              .reduce((n, x) => n + (x.total || 0), 0)
              .toLocaleString()}`}
          />
        </section>
        <section className="dashboard-grid">
          <article className="panel">
            <div className="panel-head">
              <div>
                <small>Enquiry basket</small>
                <h2>Products you selected</h2>
              </div>
              <Link href="/cart">Edit basket</Link>
            </div>
            {lines.length ? (
              lines.slice(0, 4).map((x) => (
                <div className="buyer-line" key={x.product.slug}>
                  <Image width={52} height={52} src={x.product.image} alt="" />
                  <span>
                    <b>{x.product.name}</b>
                    <small>
                      {x.quantity} × {formatDemoPrice(x.product.price)}
                    </small>
                  </span>
                  <strong>
                    {formatDemoPrice(x.quantity * x.product.price)}
                  </strong>
                </div>
              ))
            ) : (
              <div className="panel-empty">
                <ShoppingBasket />
                <b>No products selected</b>
                <p>Your saved enquiry basket will appear here.</p>
              </div>
            )}
          </article>
          <article className="panel" id="orders">
            <div className="panel-head">
              <div>
                <small>Status</small>
                <h2>Recent orders</h2>
              </div><button className="icon-refresh" onClick={()=>void loadOrders()} aria-label="Refresh orders"><RefreshCw/></button>
            </div>
            {ordersError&&<p className="form-error">{ordersError}</p>}
            {orders.length ? (
              orders.map((order) => <OrderTracker order={order} key={order._id}/>)
            ) : (
              <div className="panel-empty">
                <PackageOpen />
                <b>No submitted orders</b>
                <p>
                  After checkout, farm-confirmed status updates appear here.
                </p>
              </div>
            )}
          </article>
        </section>
        <section className="dashboard-grid">
          <article className="panel" id="invoices">
            <div className="panel-head">
              <div>
                <small>Documents</small>
                <h2>Invoices & receipts</h2>
              </div>
              <FileText />
            </div>
            {account.invoices.length?account.invoices.map(invoice=><div className="module-row" key={invoice._id}><span><b>{invoice.invoiceNumber}</b><small>SSP {invoice.total?.toLocaleString()}</small></span><b>{invoice.status}</b></div>):<div className="panel-empty"><b>No financial documents</b><p>Issued invoices and payment receipts remain private to this account.</p></div>}
          </article>
          <article className="panel" id="notifications">
            <div className="panel-head">
              <div>
                <small>Communication</small>
                <h2>Notifications</h2>
              </div>
              <Bell />
            </div>
            {account.notifications.length?account.notifications.map(note=><div className="module-row" key={note._id}><span><b>{note.title}</b><small>{note.message}</small></span>{!note.readAt&&<button className="portal-cta secondary" onClick={async()=>{await api(`/buyer/notifications/${note._id}/read`,{method:"PATCH"});setAccount(old=>({...old,notifications:old.notifications.map(x=>x._id===note._id?{...x,readAt:new Date().toISOString()}:x)}))}}>Mark read</button>}</div>):<div className="panel-empty"><b>You are up to date</b><p>Order, invoice and payment updates will appear here.</p></div>}
          </article>
        </section>
        <section className="panel manager-module" id="payments"><div className="panel-head"><div><small>Payment history</small><h2>Your payments</h2></div></div>{account.payments.length?account.payments.map(payment=><div className="module-row" key={payment._id}><span><b>{payment.reference||"Payment record"}</b><small>SSP {payment.amount?.toLocaleString()}</small></span><b>{payment.status}</b></div>):<div className="panel-empty"><b>No payments recorded</b><p>Verified payments and pay-on-delivery receipts will appear here.</p></div>}</section>
        <AccountSettings />
      </main>
    </PortalShell>
  );
}
const tracking=["PENDING","QUOTED","CONFIRMED","PROCESSING","READY","DISPATCHED","IN_TRANSIT","DELIVERED"];
function OrderTracker({order}:{order:BuyerOrder}){const current=tracking.indexOf(order.status);return <article className="order-tracker"><div className="order-tracker-head"><span><b>{order.orderNumber}</b><small>{new Date(order.createdAt).toLocaleString()} · {order.items.length} item{order.items.length===1?"":"s"}</small></span><strong>{order.status.replaceAll("_"," ")}</strong></div><div className="order-items">{order.items.map((item,index)=><span key={`${item.name}-${index}`}><b>{item.name}</b><small>{item.quantity} {item.unit||"unit"}</small></span>)}</div><div className="tracking-steps">{tracking.map((status,index)=><span className={index<=current?"done":""} key={status}><i/>{status.replaceAll("_"," ")}</span>)}</div>{order.statusHistory.at(-1)?.note&&<p>{order.statusHistory.at(-1)?.note}</p>}</article>}
function Metric({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
}) {
  return (
    <article className="metric">
      <i>{icon}</i>
      <small>{label}</small>
      <strong>{value}</strong>
      <span>Live account value</span>
    </article>
  );
}
