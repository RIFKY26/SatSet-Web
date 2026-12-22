"use client";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Wallet, Ticket, Clock3, ShieldCheck, ChevronRight, Zap } from "lucide-react";
import { HeroArt, ServiceIcon } from "@/components/brand";
import { useDemo } from "@/components/use-demo";
import { money, vouchers, stageLabels } from "@/lib/satset-api";
export default function Home() {
  const state = useDemo(), latest = state?.orders[0];
  return <div className="home-page">
    <div className="page-heading"><div className="eyebrow"><span className="eyebrow-line"/> DASHBOARD</div><h1>Halo, {state?.signedIn ? state.profile.name : "teman SatSet"}!</h1><p>Mau bepergian atau kirim paket hari ini?</p></div>
    <section className="hero">
      <div className="hero-copy"><span className="hero-kicker"><Zap size={14} fill="currentColor"/> SATSET ON DEMAND</span>
        <h2>Perjalanan dan kiriman,<br/><em>sat set.</em></h2>
        <p>Pesan ojek atau kirim paket dalam satu aplikasi. Coba alurnya lewat simulasi interaktif.</p>
        <Link className="primary-button" href="/book/ride">Pesan SatRide <ArrowRight size={18}/></Link>
      </div><HeroArt/>
    </section>
    <section className="home-section">
      <div className="section-title"><div><div className="eyebrow">LAYANAN</div><h2>Pilih layanan</h2></div><span className="section-note">Dua cara lebih praktis</span></div>
      <div className="service-grid">{(["ride","send"] as const).map(s => <Link key={s} href={"/book/"+s} className="service-card">
        <span className={"service-icon "+s}><ServiceIcon service={s}/></span>
        <span className="service-copy"><strong>Sat{s === "ride" ? "Ride" : "Send"}</strong><small>{s === "ride" ? "Ojek untuk perjalanan harian" : "Kirim paket instan"}</small></span>
        <span className="card-arrow"><ArrowUpRight size={19}/></span>
      </Link>)}</div>
    </section>
    <div className="dashboard-grid">
      <section className="panel promo-panel"><div className="panel-heading"><span className="panel-icon"><Ticket size={20}/></span><div><div className="eyebrow">PROMO</div><h2>Voucher tersedia</h2></div></div>
        <div className="voucher-list">{vouchers.map(v => <div className="voucher" key={v.code}><span className="voucher-code">{v.code}</span><span><strong>{v.label}</strong><small>Min. {money(v.min)} · maks. {money(v.max)}</small></span></div>)}</div>
      </section>
      <section className="panel wallet-panel"><div className="panel-heading"><span className="panel-icon"><Wallet size={20}/></span><div><div className="eyebrow">SATPAY</div><h2>Saldo demo</h2></div></div>
        <div className="balance">{money(state?.balance ?? 100000)}</div><p className="muted">Saldo simulasi untuk pembayaran pesanan.</p>
        <div className="wallet-foot"><ShieldCheck size={16}/> Tanpa transaksi uang asli</div>
      </section>
    </div>
    <section className="panel recent-panel"><div className="panel-heading"><span className="panel-icon"><Clock3 size={20}/></span><div><div className="eyebrow">AKTIVITAS</div><h2>Pesanan terakhir</h2></div><Link className="text-link push-right" href="/orders">Semua pesanan <ChevronRight size={16}/></Link></div>
      {latest ? <Link className="recent-row" href={"/tracking/"+latest.id}><span><strong>Sat{latest.service === "ride" ? "Ride" : "Send"} · {latest.id}</strong><small>{latest.pickup.name} → {latest.destination.name}</small></span><span className="status-pill">{stageLabels[latest.stage]}</span></Link> :
        <p className="empty-inline">Belum ada pesanan. Pilih layanan untuk memulai simulasi.</p>}
    </section>
  </div>;
}

