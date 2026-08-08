"use client";
import { useEffect, useState } from "react";
import { Bell, CalendarDays, CheckCircle2, Clock3, Wallet } from "lucide-react";
import { PortalShell } from "./portal-shell";
import { api } from "@/lib/api";
import { AccountSettings } from "./account-settings";
type WorkerData={tasks:{_id:string;title:string;status:string;dueAt?:string}[];attendance:unknown[];wages:{_id:string;netAmount:number;status:string;periodStart?:string}[];notifications:{_id:string;title:string;message:string}[];inquiries:{_id:string;name:string;category:string;message:string;status:string}[];orders:{_id:string;orderNumber:string;status:string}[]};
export function WorkerDashboard() {
  const [data,setData]=useState<WorkerData>({tasks:[],attendance:[],wages:[],notifications:[],inquiries:[],orders:[]});
  const load=()=>api<WorkerData>("/worker/overview").then(setData).catch(()=>undefined);useEffect(()=>{void load()},[]);
  async function taskStatus(id:string,status:string){await api(`/worker/tasks/${id}`,{method:"PATCH",body:JSON.stringify({status})});await load()}
  async function inquiryStatus(id:string,status:string){await api(`/worker/inquiries/${id}`,{method:"PATCH",body:JSON.stringify({status})});await load()}
  async function orderStatus(id:string,status:string){await api(`/orders/${id}/status`,{method:"PATCH",body:JSON.stringify({status,note:"Updated by delivery worker"})});await load()}
  return (
    <PortalShell role="worker">
      <main className="dashboard">
        <div className="dashboard-title">
          <div>
            <span className="eyebrow">Personal work portal</span>
            <h1>Your farm work</h1>
            <p>
              Only your assignments, attendance, wage records and notices are
              visible here.
            </p>
          </div>
          <span className="privacy-badge">Private worker view</span>
        </div>
        <section className="metric-grid">
          <Metric icon={<CheckCircle2 />} label="Open tasks" value={String(data.tasks.filter(x=>x.status!=="DONE").length)} />
          <Metric icon={<CalendarDays />} label="Scheduled shifts" value="0" />
          <Metric icon={<Clock3 />} label="Attendance entries" value={String(data.attendance.length)} />
          <Metric icon={<Wallet />} label="Wage records" value={String(data.wages.length)} />
        </section>
        <section className="dashboard-grid">
          <article className="panel" id="tasks">
            <div className="panel-head">
              <div>
                <small>Assignments</small>
                <h2>Your tasks</h2>
              </div>
            </div>
            {data.tasks.length?data.tasks.map(task=><div className="module-row actionable" key={task._id}><span><b>{task.title}</b>{task.dueAt&&<small>{new Date(task.dueAt).toLocaleDateString()}</small>}</span><select value={task.status} onChange={event=>void taskStatus(task._id,event.target.value)}><option>TODO</option><option>IN_PROGRESS</option><option>DONE</option></select></div>):<Empty title="No tasks assigned" copy="New farm assignments from your manager will appear here."/>}
          </article>
          <article className="panel" id="production">
            <div className="panel-head">
              <div>
                <small>Schedule</small>
                <h2>Upcoming work</h2>
              </div>
              <CalendarDays />
            </div>
            {data.orders.length?data.orders.map(order=><div className="module-row actionable" key={order._id}><span><b>{order.orderNumber}</b><small>{order.status.replaceAll("_"," ")}</small></span><select value={order.status} onChange={event=>void orderStatus(order._id,event.target.value)}><option>READY</option><option>DISPATCHED</option><option>IN_TRANSIT</option><option>DELIVERED</option></select></div>):<Empty title="No deliveries waiting" copy="Ready and in-transit orders will appear here."/>}
          </article>
        </section>
        <section className="dashboard-grid">
          <article className="panel" id="wages">
            <div className="panel-head">
              <div>
                <small>Personal records</small>
                <h2>Wages</h2>
              </div>
              <Wallet />
            </div>
            {data.wages.length?data.wages.map(wage=><div className="module-row" key={wage._id}><span>SSP {wage.netAmount?.toLocaleString()}</span><b>{wage.status}</b></div>):<Empty title="No wage statement issued" copy="Approved wage periods and payment dates will be shown privately."/>}
          </article>
          <article className="panel" id="notifications">
            <div className="panel-head">
              <div>
                <small>Farm updates</small>
                <h2>Notifications</h2>
              </div>
              <Bell />
            </div>
            {data.notifications.length?data.notifications.map(note=><div className="module-row" key={note._id}><span><b>{note.title}</b><small>{note.message}</small></span></div>):<Empty title="No new notices" copy="Task, attendance and administrative notices will appear here."/>}
          </article>
        </section>
        <section className="panel manager-module" id="requests"><div className="panel-head"><div><small>Buyer service</small><h2>Buyer enquiries</h2><p>Move new enquiries into progress and resolve them after responding to the buyer.</p></div></div>{data.inquiries.length?data.inquiries.map(item=><div className="module-row actionable" key={item._id}><span><b>{item.name} · {item.category}</b><small>{item.message}</small></span><select value={item.status} onChange={event=>void inquiryStatus(item._id,event.target.value)}><option>NEW</option><option>IN_PROGRESS</option><option>RESOLVED</option></select></div>):<Empty title="No open buyer enquiries" copy="All buyer requests are resolved."/>}</section>
        <AccountSettings />
      </main>
    </PortalShell>
  );
}
function Metric({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <article className="metric">
      <i>{icon}</i>
      <small>{label}</small>
      <strong>{value}</strong>
      <span>Personal record</span>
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
