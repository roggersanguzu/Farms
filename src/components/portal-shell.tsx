"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BarChart3,
  Bell,
  Boxes,
  ClipboardList,
  CreditCard,
  FileText,
  Home,
  Leaf,
  LogOut,
  Menu,
  Package,
  Settings,
  ShoppingCart,
  Users,
  Wallet,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Logo } from "./logo";
import { useAuth } from "./auth-provider";
const icons = {
  overview: Home,
  orders: ShoppingCart,
  products: Package,
  inventory: Boxes,
  production: Leaf,
  workers: Users,
  payments: CreditCard,
  reports: BarChart3,
  tasks: ClipboardList,
  wages: Wallet,
  invoices: FileText,
  notifications: Bell,
  requests: ClipboardList,
  settings: Settings,
};
export function PortalShell({
  role,
  children,
}: {
  role: "manager" | "buyer" | "worker";
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState("overview");
  const { user, loading, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  useEffect(() => {
    const update = () => setSection(window.location.hash.slice(1) || "overview");
    update();
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
  const sets = {
    manager: [
      "overview",
      "orders",
      "products",
      "inventory",
      "production",
      "workers",
      "payments",
      "reports",
      "settings",
    ],
    buyer: [
      "overview",
      "orders",
      "invoices",
      "payments",
      "notifications",
      "settings",
    ],
    worker: [
      "overview",
      "tasks",
      "production",
      "wages",
      "notifications",
      "requests",
      "settings",
    ],
  };
  const hasRole = role === "manager"
    ? user?.role === "MANAGER" || user?.role === "SUPER_ADMIN"
    : user?.role === role.toUpperCase();
  if (!loading && (!user || !hasRole)) {
    router.replace(role === "buyer" ? "/account" : "/staff");
    return <div className="portal-loading">Redirecting to secure sign in…</div>;
  }
  return (
    <div className="app-shell">
      <aside className={open ? "open" : ""}>
        <div className="portal-brand">
          <Logo light />
          <button onClick={() => setOpen(false)}>
            <X />
          </button>
        </div>
        <div className="portal-role">{role} portal</div>
        <nav>
          {sets[role].map((item, i) => {
            const Icon = icons[item as keyof typeof icons];
            const href =
              i === 0 ? `/portal/${role}` : `/portal/${role}#${item}`;
            return (
              <Link
                className={pathname === `/portal/${role}` && section === item ? "active" : ""}
                href={href}
                key={item}
                onClick={() => { setSection(item); setOpen(false); }}
              >
                <Icon />
                {item}
              </Link>
            );
          })}
        </nav>
        <button
          className="portal-logout"
          onClick={async () => {
            await logout();
            router.push("/");
          }}
        >
          <LogOut /> Sign out
        </button>
      </aside>
      <div className="portal-main">
        <header>
          <button className="portal-menu" onClick={() => setOpen(true)}>
            <Menu />
          </button>
          <div>
            <small>Yasin Farms operations</small>
            <b>{user?.name || "Loading account…"}</b>
          </div>
          <Link href="/" target="_blank">
            View public site
          </Link>
        </header>
        {children}
      </div>
    </div>
  );
}
