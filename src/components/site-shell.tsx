"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  Menu,
  Search,
  ShoppingBasket,
  X,
  ArrowRight,
  Facebook,
  MapPin,
  Mail,
  Phone,
  ChevronDown,
  Languages,
  Moon,
  Sun,
  MessageCircle,
  Bot,
  Send,
  UserRound,
} from "lucide-react";
import { Logo } from "./logo";
import { nav, products } from "@/lib/data";
import { useCart } from "./cart-provider";
import { useExperience } from "./experience-provider";
import { api } from "@/lib/api";
const groups = [
  { name: "Cattle", href: "/animals/cows" },
  { name: "Goats", href: "/animals/goats" },
  { name: "Sheep", href: "/animals/sheep" },
  { name: "Chickens", href: "/animals/chickens" },
  { name: "Ducks", href: "/animals/ducks" },
  { name: "Turkeys", href: "/animals/turkeys" },
];
export function Header() {
  const [menu, setMenu] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const { count } = useCart();
  const router = useRouter();
  const matches = query.trim()
    ? products
        .filter((p) =>
          `${p.name} ${p.category} ${p.group}`
            .toLowerCase()
            .includes(query.toLowerCase()),
        )
        .slice(0, 6)
    : [];
  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (query.trim())
      router.push(`/products?q=${encodeURIComponent(query.trim())}`);
  }
  const labels = ["Home", "Our Farm", "Products", "Pineapples", "Animals", "Honey"];
  return (
    <>
      <div className="topbar">
        <span>Farm produce • livestock • apiary</span>
        <Link href="/wholesale">
          Wholesale <ArrowRight size={14} />
        </Link>
      </div>
      <header className="header">
        <Logo />
        <nav>
        {nav.slice(0, 6).map(([, href], i) => (
            <div className="nav-item" key={href}>
              <Link href={href}>{labels[i]}</Link>
              {href === "/animals" && (
                <>
                  <ChevronDown className="nav-chevron" />
                  <div className="mega-menu">
                    <div>
                      <small>Animals & birds</small>
                      <h3>Browse the farm</h3>
                      <p>Explore animals by type and growth stage.</p>
                    </div>
                    <div>
                      {groups.map((g) => (
                        <Link key={g.href} href={g.href}>
                          {g.name}
                          <ArrowRight />
                        </Link>
                      ))}
                    </div>
                    <div>
                      <Link href="/honey">Honey collection</Link>
                      <Link href="/pineapples">Pineapple harvest</Link>
                      <Link href="/wholesale">Bulk purchasing</Link>
                    </div>
                  </div>
                </>
              )}
            </div>
          ))}
        </nav>
        <div className="header-actions">
          <ExperienceTools compact />
          <button onClick={() => setSearchOpen((x) => !x)} aria-label="Search">
            <Search />
          </button>
          <Link className="basket" href="/cart">
            <ShoppingBasket />
            <span>Basket</span>
            {count > 0 && <b className="cart-count">{count}</b>}
          </Link>
          <Link className="login-link" href="/account">
            <UserRound />
            <span>Login</span>
          </Link>
          <button
            className="menu-btn"
            onClick={() => setMenu((x) => !x)}
            aria-label="Menu"
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
        {searchOpen && (
          <div className="compact-search">
            <form onSubmit={submit}>
              <Search />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products"
              />
              <button type="button" onClick={() => setSearchOpen(false)}>
                <X />
              </button>
            </form>
            {query && (
              <div className="search-results">
                {matches.length ? (
                  matches.map((p) => (
                    <Link
                      onClick={() => setSearchOpen(false)}
                      key={p.slug}
                      href={`/products/${p.slug}`}
                    >
                      <span>
                        <b>{p.name}</b>
                        <small>
                          {p.category} · {p.size}
                        </small>
                      </span>
                      <ArrowRight />
                    </Link>
                  ))
                ) : (
                  <p>No products match “{query}”.</p>
                )}
                <Link
                  className="all-results"
                  href={`/products?q=${encodeURIComponent(query)}`}
                >
                  See all results
                </Link>
              </div>
            )}
          </div>
        )}
      </header>
      {menu && (
        <div className="mobile-nav">
          {nav.map(([name, href], i) => (
            <Link onClick={() => setMenu(false)} key={href} href={href}>
              {i < 5 ? labels[i] : name}
              <ArrowRight size={18} />
            </Link>
          ))}
          <Link href="/contact">Contact us</Link>
        </div>
      )}
    </>
  );
}
export function Footer() {
  return (
    <footer>
      <div className="footer-lead">
        <Logo light />
        <h2>
          From our farm,
          <br />
          with purpose.
        </h2>
        <Link className="round-link" href="/contact">
          Let&apos;s talk <ArrowRight />
        </Link>
      </div>
      <div className="footer-grid">
        <div>
          <p>
            Yasin Farms brings farm production, responsible animal care, apiary
            work, and agricultural trade together.
          </p>
          <div className="socials">
            <a
              href="https://www.facebook.com/MosesYasin211/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
            >
              <Facebook />
            </a>
          </div>
        </div>
        <div>
          <h4>Explore</h4>
          {nav.slice(0, 4).map(([n, h]) => (
            <Link key={h} href={h}>
              {n}
            </Link>
          ))}
        </div>
        <div>
          <h4>Business</h4>
          <Link href="/wholesale">Wholesale orders</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/account">Buyer account</Link>
          <Link href="/staff">Staff portal</Link>
        </div>
        <div>
          <h4>Contact</h4>
          <p>
            <MapPin /> Location managed in admin
          </p>
          <p>
            <Mail /> Email managed in admin
          </p>
          <p>
            <Phone /> Phone managed in admin
          </p>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Yasin Farms Limited</span>
        <span>Growing responsibly. Trading thoughtfully.</span>
      </div>
    </footer>
  );
}
export function ExperienceTools({ compact = false }: { compact?: boolean }) {
  const { language, setLanguage, theme, toggleTheme } = useExperience();
  return (
    <div className={compact ? "header-tools" : "experience-tools"}>
      <label title="Language">
        <Languages />
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value as "en" | "fr" | "ar")}
        >
          <option value="en">EN</option>
          <option value="fr">FR</option>
          <option value="ar">AR</option>
        </select>
      </label>
      <button onClick={toggleTheme} title="Change theme">
        {theme === "light" ? <Moon /> : <Sun />}
      </button>
    </div>
  );
}
export function FarmAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<
    { role: "user" | "assistant"; content: string }[]
  >([
    {
      role: "assistant",
      content:
        "Hello! Ask me about Yasin Farms products, wholesale ordering, or finding something on the website.",
    },
  ]);
  const [value, setValue] = useState("");
  const [busy, setBusy] = useState(false);
  async function send(e: React.FormEvent) {
    e.preventDefault();
    if (!value.trim() || busy) return;
    const next = [
      ...messages,
      { role: "user" as const, content: value.trim() },
    ];
    setMessages(next);
    setValue("");
    setBusy(true);
    try {
      const data = await api<{ message: string }>("/agent/chat", {
        method: "POST",
        body: JSON.stringify({
          messages: next.filter(
            (x) => x.role === "user" || x.role === "assistant",
          ),
        }),
      });
      setMessages([...next, { role: "assistant", content: data.message }]);
    } catch (err) {
      setMessages([
        ...next,
        {
          role: "assistant",
          content: err instanceof Error ? err.message : "Assistant unavailable",
        },
      ]);
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <button
        className="agent-launcher"
        onClick={() => setOpen((x) => !x)}
        aria-label="Yasin Farms assistant"
      >
        <Bot />
        {!open && <span>Ask Yasin AI</span>}
      </button>
      {open && (
        <section className="agent-panel">
          <header>
            <span>
              <Bot />
              <b>Yasin Farm Assistant</b>
            </span>
            <button onClick={() => setOpen(false)}>
              <X />
            </button>
          </header>
          <div className="agent-messages">
            {messages.map((m, i) => (
              <p className={m.role} key={i}>
                {m.content}
              </p>
            ))}
            {busy && <p className="assistant">Thinking…</p>}
          </div>
          <form onSubmit={send}>
            <input
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Ask about products…"
            />
            <button>
              <Send />
            </button>
          </form>
          <small>
            AI can make mistakes. Confirm stock and prices with the farm.
          </small>
        </section>
      )}
    </>
  );
}
export function SiteShell({ children }: { children: React.ReactNode }) {
  const phone = process.env.NEXT_PUBLIC_WHATSAPP_PHONE_NUMBER;
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
      <FarmAssistant />
      <Link
        className="whatsapp"
        href={phone ? `https://wa.me/${phone.replace(/\D/g, "")}` : "/contact"}
        aria-label="Contact Yasin Farms on WhatsApp"
      >
        <MessageCircle />
      </Link>
    </>
  );
}
