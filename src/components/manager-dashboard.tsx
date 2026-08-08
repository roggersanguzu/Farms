/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";
import { useEffect, useState } from "react";
import {
  ArrowDownToLine,
  ArrowUpRight,
  Boxes,
  ClipboardCheck,
  Coins,
  PackageCheck,
  Plus,
  Users,
} from "lucide-react";
import { PortalShell } from "./portal-shell";
import { api } from "@/lib/api";
import { ManagerModule, ReportTools } from "./manager-modules";
import { AccountAdministration } from "./account-administration";
import { AccountSettings } from "./account-settings";
type Report = {
  summary: {
    orders: number;
    sales: number;
    outstandingPayments: number;
    availableProducts: number;
    activeWorkers: number;
    presentAttendances: number;
    wageTotal: number;
  };
  inventory: { _id: string; quantity: number; items: number }[];
  production: { _id: string; quantity: number; records: number }[];
};
const empty: Report = {
  summary: {
    orders: 0,
    sales: 0,
    outstandingPayments: 0,
    availableProducts: 0,
    activeWorkers: 0,
    presentAttendances: 0,
    wageTotal: 0,
  },
  inventory: [],
  production: [],
};
export function ManagerDashboard() {
  const [report, setReport] = useState(empty);
  const [connected, setConnected] = useState(false);
  useEffect(() => {
    api<Report>("/management/reports/dashboard")
      .then((x) => {
        setReport(x);
        setConnected(true);
      })
      .catch(() => setConnected(false));
  }, []);
  const s = report.summary;
  return (
    <PortalShell role="manager">
      <main className="dashboard">
        <div className="dashboard-title">
          <div>
            <span className="eyebrow">Operational command centre</span>
            <h1>Farm overview</h1>
            <p>
              {connected
                ? "Live business records from the management API."
                : "Connect MongoDB and sign in as a manager to populate live operational data."}
            </p>
          </div>
          <div className="dashboard-actions">
            <button onClick={() => window.print()}>
              <ArrowDownToLine /> Export / print
            </button>
            <button className="primary">
              <Plus /> New record
            </button>
          </div>
        </div>
        <section className="metric-grid">
          <Metric
            icon={<Coins />}
            label="Recorded sales"
            value={`SSP ${s.sales.toLocaleString()}`}
            note="Selected period"
          />
          <Metric
            icon={<ClipboardCheck />}
            label="Orders"
            value={s.orders}
            note="All order states"
          />
          <Metric
            icon={<PackageCheck />}
            label="Available products"
            value={s.availableProducts}
            note="Active and seasonal"
          />
          <Metric
            icon={<Users />}
            label="Active workers"
            value={s.activeWorkers}
            note={`${s.presentAttendances} attendance records`}
          />
        </section>
        <section className="dashboard-grid">
          <article className="panel chart-panel">
            <div className="panel-head">
              <div>
                <small>Production activity</small>
                <h2>Recorded quantities</h2>
              </div>
              <select aria-label="Report period">
                <option>Last 30 days</option>
                <option>This quarter</option>
                <option>This year</option>
              </select>
            </div>
            {report.production.length ? (
              <div className="bar-chart">
                {report.production.map((x, i) => (
                  <div key={x._id}>
                    <span
                      style={{
                        height: `${Math.max(12, Math.min(100, x.quantity))}%`,
                      }}
                    />
                    <b>{x.quantity}</b>
                    <small>{x._id}</small>
                  </div>
                ))}
              </div>
            ) : (
              <Empty
                title="No production records yet"
                copy="Plantings, harvests, honey batches and animal events will create this chart."
              />
            )}
          </article>
          <article className="panel">
            <div className="panel-head">
              <div>
                <small>Finance</small>
                <h2>Payment position</h2>
              </div>
              <ArrowUpRight />
            </div>
            <div className="big-number">
              <small>Outstanding</small>
              <b>SSP {s.outstandingPayments.toLocaleString()}</b>
            </div>
            <div className="progress-row">
              <span>Wages recorded</span>
              <b>SSP {s.wageTotal.toLocaleString()}</b>
            </div>
            <div className="progress-row">
              <span>Sales recorded</span>
              <b>SSP {s.sales.toLocaleString()}</b>
            </div>
          </article>
        </section>
        <section className="dashboard-grid">
          <article className="panel table-panel">
            <div className="panel-head">
              <div>
                <small>Stock control</small>
                <h2>Inventory by type</h2>
              </div>
              <Boxes />
            </div>
            <div className="data-table">
              <div className="table-row head">
                <span>Type</span>
                <span>Items</span>
                <span>Quantity</span>
              </div>
              {report.inventory.length ? (
                report.inventory.map((x) => (
                  <div className="table-row" key={x._id}>
                    <b>{x._id}</b>
                    <span>{x.items}</span>
                    <span>{x.quantity}</span>
                  </div>
                ))
              ) : (
                <Empty
                  title="Inventory is ready"
                  copy="Create inventory items to track stock, reserved quantities and reorder levels."
                />
              )}
            </div>
          </article>
          <article className="panel">
            <div className="panel-head">
              <div>
                <small>Operational setup</small>
                <h2>Management modules</h2>
              </div>
            </div>
            {[
              "Products & media",
              "Orders & invoices",
              "Production & harvests",
              "Workers & attendance",
              "Payments & reports",
            ].map((x) => (
              <div className="module-row" key={x}>
                <span>{x}</span>
                <b>Ready</b>
              </div>
            ))}
          </article>
        </section>
        <section className="panel admin-section">
          <div className="panel-head">
            <div>
              <small>Secure administration</small>
              <h2>Management workspace</h2>
            </div>
          </div>
          <p>
            Protected API modules are available for customers, orders, payments,
            invoices, farms, inventory, production, workers, attendance, wages,
            tasks, notifications and editable public content. Records remain
            empty until entered by an authorised manager.
          </p>
        </section>
        <ManagerModule id="orders" title="Orders" description="Review every buyer order and update financial or delivery progress. Status changes notify the buyer." resource="orders" allowCreate={false} fields={[{name:"status",label:"Status",type:"select",options:["PENDING","QUOTED","CONFIRMED","PROCESSING","READY","DISPATCHED","IN_TRANSIT","DELIVERED","COMPLETED","CANCELLED"]},{name:"paymentMethod",label:"Payment method",type:"select",options:["PAY_ON_DELIVERY","BANK_TRANSFER","MOBILE_MONEY","OTHER"]},{name:"paymentStatus",label:"Payment status",type:"select",options:["PENDING","VERIFIED","PAID","FAILED","REFUNDED"]},{name:"total",label:"Total SSP",type:"number"},{name:"notes",label:"Notes",type:"textarea"}]} columns={[{key:"orderNumber",label:"Order"},{key:"buyer.name",label:"Buyer"},{key:"status",label:"Status"},{key:"paymentMethod",label:"Method"},{key:"paymentStatus",label:"Payment"},{key:"total",label:"Total SSP"}]} />
        <ManagerModule id="products" title="Product categories" description="Create the categories used to organise products. Copy a category ID when creating a product." resource="categories" createLabel="New category" fields={[{name:"name",label:"Name",required:true},{name:"slug",label:"URL slug",required:true},{name:"description",label:"Description",type:"textarea"},{name:"sortOrder",label:"Sort order",type:"number",defaultValue:0},{name:"isActive",label:"Active",type:"checkbox",defaultValue:true}]} columns={[{key:"name",label:"Category"},{key:"slug",label:"Slug"},{key:"isActive",label:"Active"},{key:"_id",label:"Category ID"}]} />
        <ManagerModule id="catalogue-products" title="Products" description="Manage saleable products, units, catalogue status and publishing details." resource="products" createLabel="New product" fields={[{name:"name",label:"Product name",required:true},{name:"slug",label:"URL slug",required:true},{name:"sku",label:"SKU"},{name:"category",label:"Category ID",required:true},{name:"description",label:"Description",type:"textarea"},{name:"status",label:"Status",type:"select",options:["DRAFT","ACTIVE","SEASONAL","UNAVAILABLE"],defaultValue:"DRAFT"},{name:"unit",label:"Unit",required:true},{name:"price.amount",label:"Price SSP",type:"number",required:true},{name:"price.currency",label:"Currency",defaultValue:"SSP"},{name:"price.onRequest",label:"Price on request",type:"checkbox"},{name:"imageUrl",label:"Cloudinary image URL"},{name:"attributes.size",label:"Size or pack"},{name:"attributes.group",label:"Product group"},{name:"minimumOrderQuantity",label:"Minimum order",type:"number",defaultValue:1},{name:"featured",label:"Featured",type:"checkbox"}]} columns={[{key:"name",label:"Product"},{key:"sku",label:"SKU"},{key:"status",label:"Status"},{key:"unit",label:"Unit"},{key:"price.amount",label:"Price SSP"},{key:"minimumOrderQuantity",label:"Minimum"}]} />
        <ManagerModule id="inventory" title="Inventory" description="Track quantities, reserved stock and reorder thresholds for every farm." resource="inventory" createLabel="New stock item" fields={[{name:"name",label:"Item name",required:true},{name:"sku",label:"SKU"},{name:"farm",label:"Farm ID",required:true},{name:"type",label:"Type",type:"select",required:true,options:["PRODUCT","FEED","SUPPLY","EQUIPMENT","PACKAGING"]},{name:"quantity",label:"Quantity",type:"number",defaultValue:0},{name:"reservedQuantity",label:"Reserved",type:"number",defaultValue:0},{name:"unit",label:"Unit",required:true},{name:"reorderLevel",label:"Reorder level",type:"number",defaultValue:0}]} columns={[{key:"name",label:"Item"},{key:"type",label:"Type"},{key:"quantity",label:"Quantity"},{key:"reservedQuantity",label:"Reserved"},{key:"reorderLevel",label:"Reorder at"}]} />
        <ManagerModule id="production" title="Production" description="Record planting, harvest, livestock, acquisition, loss and honey activity." resource="production" createLabel="Record production" fields={[{name:"farm",label:"Farm ID",required:true},{name:"category",label:"Category ID",required:true},{name:"product",label:"Product ID"},{name:"type",label:"Activity",type:"select",required:true,options:["PLANTING","HARVEST","BIRTH","ACQUISITION","HONEY_HARVEST","LOSS","OTHER"]},{name:"recordedAt",label:"Date",type:"date"},{name:"quantity",label:"Quantity",type:"number"},{name:"unit",label:"Unit"},{name:"batchCode",label:"Batch code"},{name:"notes",label:"Notes",type:"textarea"}]} columns={[{key:"type",label:"Activity"},{key:"recordedAt",label:"Date"},{key:"quantity",label:"Quantity"},{key:"unit",label:"Unit"},{key:"batchCode",label:"Batch"}]} />
        <ManagerModule id="worker-profiles" title="Worker profiles" description="Manage operational worker profiles. Login accounts remain controlled by the super administrator." resource="workers" createLabel="Add worker profile" fields={[{name:"user",label:"Worker user ID",required:true,help:"The super administrator creates the worker login first."},{name:"farm",label:"Farm ID",required:true},{name:"employeeNumber",label:"Employee number",required:true},{name:"jobTitle",label:"Job title"},{name:"startDate",label:"Start date",type:"date"},{name:"status",label:"Status",type:"select",options:["ACTIVE","ON_LEAVE","INACTIVE"],defaultValue:"ACTIVE"}]} columns={[{key:"employeeNumber",label:"Employee"},{key:"jobTitle",label:"Job title"},{key:"status",label:"Status"},{key:"startDate",label:"Started"}]} />
        <ManagerModule id="payments" title="Payments" description="Record, verify and reconcile payments including pay-on-delivery collections." resource="payments" createLabel="Record payment" fields={[{name:"order",label:"Order ID",required:true},{name:"reference",label:"Reference"},{name:"provider",label:"Provider"},{name:"method",label:"Method"},{name:"amount",label:"Amount SSP",type:"number",required:true},{name:"currency",label:"Currency",defaultValue:"SSP"},{name:"status",label:"Status",type:"select",options:["PENDING","COMPLETED","FAILED","REFUNDED"],defaultValue:"PENDING"},{name:"paidAt",label:"Paid date",type:"date"}]} columns={[{key:"reference",label:"Reference"},{key:"method",label:"Method"},{key:"amount",label:"Amount"},{key:"currency",label:"Currency"},{key:"status",label:"Status"}]} />
        <ManagerModule id="farms" title="Farms and sections" description="Maintain operating farms and production locations." resource="farms" fields={[{name:"name",label:"Farm name",required:true},{name:"code",label:"Code",required:true},{name:"description",label:"Description",type:"textarea"},{name:"location.label",label:"Location label"},{name:"isActive",label:"Active",type:"checkbox",defaultValue:true}]} columns={[{key:"name",label:"Farm"},{key:"code",label:"Code"},{key:"location.label",label:"Location"},{key:"isActive",label:"Active"}]} />
        <ManagerModule id="tasks" title="Worker tasks and schedules" description="Assign dated work to one or more worker profiles and monitor completion." resource="tasks" fields={[{name:"title",label:"Task title",required:true},{name:"description",label:"Instructions",type:"textarea"},{name:"farm",label:"Farm ID",required:true},{name:"assignedTo",label:"Worker profile ID",help:"Enter one worker profile ID."},{name:"status",label:"Status",type:"select",options:["TODO","IN_PROGRESS","DONE","CANCELLED"],defaultValue:"TODO"},{name:"priority",label:"Priority",type:"select",options:["LOW","NORMAL","HIGH"],defaultValue:"NORMAL"},{name:"dueAt",label:"Due date",type:"date"}]} columns={[{key:"title",label:"Task"},{key:"status",label:"Status"},{key:"priority",label:"Priority"},{key:"dueAt",label:"Due"}]} />
        <ManagerModule id="attendance" title="Attendance" description="Record worker attendance, leave, sickness and working times." resource="attendance" fields={[{name:"worker",label:"Worker profile ID",required:true},{name:"date",label:"Date",type:"date",required:true},{name:"status",label:"Status",type:"select",required:true,options:["PRESENT","ABSENT","LEAVE","SICK"]},{name:"notes",label:"Notes",type:"textarea"}]} columns={[{key:"worker",label:"Worker"},{key:"date",label:"Date"},{key:"status",label:"Status"},{key:"notes",label:"Notes"}]} />
        <ManagerModule id="wages" title="Wages" description="Prepare, approve and record private worker wage statements." resource="wages" fields={[{name:"worker",label:"Worker profile ID",required:true},{name:"periodStart",label:"Period start",type:"date"},{name:"periodEnd",label:"Period end",type:"date"},{name:"grossAmount",label:"Gross SSP",type:"number"},{name:"deductions",label:"Deductions SSP",type:"number",defaultValue:0},{name:"netAmount",label:"Net SSP",type:"number"},{name:"status",label:"Status",type:"select",options:["DRAFT","APPROVED","PAID"],defaultValue:"DRAFT"}]} columns={[{key:"worker",label:"Worker"},{key:"periodStart",label:"Period"},{key:"netAmount",label:"Net SSP"},{key:"status",label:"Status"}]} />
        <ManagerModule id="invoices" title="Invoices" description="Create and manage buyer invoices linked to orders and customers." resource="invoices" fields={[{name:"invoiceNumber",label:"Invoice number",required:true},{name:"order",label:"Order ID",required:true},{name:"customer",label:"Customer ID",required:true},{name:"status",label:"Status",type:"select",options:["DRAFT","ISSUED","PAID","VOID","OVERDUE"],defaultValue:"DRAFT"},{name:"issuedAt",label:"Issue date",type:"date"},{name:"dueAt",label:"Due date",type:"date"},{name:"subtotal",label:"Subtotal SSP",type:"number"},{name:"tax",label:"Tax SSP",type:"number",defaultValue:0},{name:"total",label:"Total SSP",type:"number"},{name:"currency",label:"Currency",defaultValue:"SSP"}]} columns={[{key:"invoiceNumber",label:"Invoice"},{key:"status",label:"Status"},{key:"total",label:"Total SSP"},{key:"dueAt",label:"Due"}]} />
        <ManagerModule id="inquiries" title="Buyer enquiries" description="Track public and wholesale requests from first contact through resolution." resource="inquiries" allowCreate={false} fields={[{name:"status",label:"Status",type:"select",options:["NEW","IN_PROGRESS","RESOLVED","ARCHIVED"]}]} columns={[{key:"name",label:"Buyer"},{key:"contact",label:"Contact"},{key:"category",label:"Category"},{key:"message",label:"Request"},{key:"status",label:"Status"}]} />
        <ReportTools />
        <ManagerModule id="operational-settings" title="Operational settings" description="Persist operational configuration and public business preferences in MongoDB." resource="settings" createLabel="New setting" fields={[{name:"key",label:"Setting key",required:true},{name:"value",label:"Value",required:true},{name:"description",label:"Description",type:"textarea"}]} columns={[{key:"key",label:"Setting"},{key:"value",label:"Value"},{key:"description",label:"Description"}]} />
        <AccountAdministration />
        <AccountSettings />
      </main>
    </PortalShell>
  );
}
function Metric({
  icon,
  label,
  value,
  note,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  note: string;
}) {
  return (
    <article className="metric">
      <i>{icon}</i>
      <small>{label}</small>
      <strong>{value}</strong>
      <span>{note}</span>
    </article>
  );
}
function Empty({ title, copy }: { title: string; copy: string }) {
  return (
    <div className="panel-empty">
      <b>{title}</b>
      <p>{copy}</p>
    </div>
  );
}
