"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { House, ClipboardList, Bike, Layers3, UserRound, Menu, X, Bell, ArrowUpRight, MapPin, FlaskConical } from "lucide-react";
import { useState, type ReactNode } from "react";
import { BrandMark } from "./brand";
import { useDemo } from "./use-demo";
import { readNotifications } from "@/lib/satset-api";
const links = [
  { href: "/", label: "Beranda", icon: House },
  { href: "/orders", label: "Pesanan", icon: ClipboardList },
  { href: "/driver", label: "Mode Driver", icon: Bike },
  { href: "/architecture", label: "Arsitektur", icon: Layers3 },
  { href: "/profile", label: "Profil", icon: UserRound }
];
export default function Shell({ children }: { children: ReactNode }) {
  const path = usePathname(), state = useDemo();
  const [menu, setMenu] = useState(false), [notifications, setNotifications] = useState(false);
  const active = (href: string) => href === "/" ? path === "/" : path.startsWith(href);
  const unread = state?.notifications.filter(n => !n.read).length ?? 0;
  return <div className="app-shell min-h-screen">
    <aside className={"sidebar " + (menu ? "sidebar-open" : "")}>
      <Link className="brand" href="/" onClick={() => setMenu(false)}><BrandMark/><span>SatSet<span className="brand-period">.</span><small>Transport & Delivery</small></span></Link>
      <div className="nav-caption">NAVIGASI</div>
      <nav className="side-nav">{links.map(({href,label,icon: Icon}) => <Link key={href} href={href} onClick={() => setMenu(false)} className={active(href) ? "nav-active" : ""}><Icon size={20}/>{label}{active(href) && <span className="nav-indicator"/>}</Link>)}</nav>
      <div className="sidebar-bottom"><div className="sidebar-card"><span className="sidebar-card-icon"><FlaskConical size={19}/></span><strong>Ruang demo</strong><p>Jelajahi pengalaman SatSet dengan data simulasi lokal.</p><Link href="/architecture" onClick={() => setMenu(false)}>Lihat arsitektur <ArrowUpRight size={14}/></Link></div>
      <div className="sidebar-version">SatSet Portfolio <span>v1.0</span></div></div>
    </aside>
    {menu && <button className="menu-scrim" aria-label="Tutup menu" onClick={() => setMenu(false)}/>}
    <div className="main-area">
      <header className="topbar">
        <button className="mobile-menu icon-button" aria-label={menu ? "Tutup menu" : "Buka menu"} onClick={() => setMenu(!menu)}>{menu ? <X/> : <Menu/>}</button>
        <div className="top-context"><span className="context-icon"><MapPin size={18}/></span><span><small>Area layanan demo</small><strong>Jakarta & Bandung</strong></span></div>
        <div className="top-actions">
          <span className="demo-badge"><span className="live-dot"/> Mode Simulasi Portofolio</span>
          <div className="popover-wrap"><button className="icon-button bell-button" aria-label="Notifikasi" aria-expanded={notifications} onClick={() => { if (!notifications) readNotifications(); setNotifications(!notifications); }}><Bell size={20}/>{unread > 0 && <i/>}</button>
          {notifications && <div className="notification-pop"><strong>Notifikasi</strong>
            {state?.notifications.length ? <div className="notification-list">{state.notifications.map(n => <Link key={n.id} href={"/tracking/"+n.orderId} onClick={() => setNotifications(false)}><b>{n.message}</b><small>{n.orderId} · {new Date(n.createdAt).toLocaleTimeString("id-ID", {hour:"2-digit", minute:"2-digit"})}</small></Link>)}</div> : <p>Belum ada pembaruan pesanan.</p>}
          </div>}</div>
          <Link href={state?.signedIn ? "/profile" : "/auth"} className="account-link"><span className="avatar"><UserRound size={19}/></span><span>{state?.signedIn ? state.profile.name : "Masuk demo"}</span></Link>
        </div>
      </header>
      <div className="mobile-demo-badge"><span className="live-dot"/> Mode Simulasi Portofolio</div>
      <main className="main-content">{children}</main>
    </div>
    <nav className="mobile-bottom">{links.filter(l => ["/", "/orders", "/driver", "/profile"].includes(l.href)).map(({href,label,icon: Icon}) => <Link key={href} href={href} className={active(href) ? "selected" : ""}><Icon size={21}/><span>{label}</span></Link>)}</nav>
  </div>;
}

