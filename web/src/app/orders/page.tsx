"use client";
import Link from "next/link";
import { ClipboardList, ArrowRight } from "lucide-react";
import { useDemo } from "@/components/use-demo";
import { money, stageLabels } from "@/lib/satset-api";
export default function OrdersPage() {
  const state = useDemo();
  return <div><div className="page-heading"><div className="eyebrow"><span className="eyebrow-line"/> AKTIVITAS</div><h1>Riwayat pesanan</h1><p>Semua perjalanan dan kiriman pada browser ini.</p></div>
    <section className="panel"><div className="panel-heading"><span className="panel-icon"><ClipboardList size={20}/></span><h2>Daftar pesanan</h2></div>
      {!state ? <p>Memuat…</p> : state.orders.length ? state.orders.map(o => <Link key={o.id} className="history-row" href={"/tracking/"+o.id}>
        <div><strong>Sat{o.service === "ride" ? "Ride" : "Send"} · {o.id}</strong><small>{new Date(o.createdAt).toLocaleString("id-ID")} · {money(o.total)}</small><p>{o.pickup.name} → {o.destination.name}</p></div>
        <span className="status-pill">{stageLabels[o.stage]}</span><ArrowRight size={18}/>
      </Link>) : <div className="empty-state"><p>Belum ada riwayat pesanan.</p><Link className="primary-button" href="/">Pilih layanan <ArrowRight size={17}/></Link></div>}
    </section></div>;
}

