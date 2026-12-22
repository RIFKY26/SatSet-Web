"use client";
import { Bike, Radio, Package, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useDemo } from "@/components/use-demo";
import { advance, setDriverOnline, stageLabels, stages, money } from "@/lib/satset-api";
export default function DriverPage() {
  const state = useDemo();
  if (!state) return <p>Memuat mode driver…</p>;
  const active = state.orders.find(o => o.driver === "Andi Pratama" && o.stage !== "COMPLETED");
  const incoming = state.orders.filter(o => o.stage === "SEARCHING_DRIVER");
  return <div><div className="page-heading"><div className="eyebrow"><span className="eyebrow-line"/> DRIVER</div><h1>Mode Driver</h1><p>Kelola pesanan masuk dari tab lain dalam browser yang sama.</p></div>
    <section className="panel driver-status"><span className="service-icon ride"><Bike/></span><div><h2>Andi Pratama</h2><p className="muted">Driver demo · B 1234 SAT</p></div>
      <button className={"online-toggle "+(state.driverOnline ? "is-online" : "")} role="switch" aria-checked={state.driverOnline} onClick={() => setDriverOnline(!state.driverOnline)}><span className="live-dot"/>{state.driverOnline ? "Online" : "Offline"}</button>
    </section>
    <div className="stack spaced"><section className="panel"><div className="panel-heading"><span className="panel-icon"><Radio size={20}/></span><h2>Pengantaran aktif</h2></div>
      {active ? <><div className="order-detail"><strong>{active.id}</strong><span className="status-pill">{stageLabels[active.stage]}</span><p>{active.pickup.name} → {active.destination.name}</p></div>
        <div className="button-row"><button className="primary-button" onClick={() => advance(active.id)}>Perbarui status <ArrowRight size={17}/></button><Link className="secondary-button" href={"/tracking/"+active.id}>Lacak</Link></div></> :
        <p className="empty-inline">Belum ada pengantaran aktif.</p>}
    </section>
    <section className="panel"><div className="panel-heading"><span className="panel-icon"><Package size={20}/></span><h2>Pesanan masuk</h2></div>
      {!state.driverOnline && <p className="field-hint">Aktifkan status Online untuk menerima pesanan secara manual.</p>}
      {incoming.length ? incoming.map(o => <div key={o.id} className="order-detail"><strong>{o.id} · Sat{o.service === "ride" ? "Ride" : "Send"}</strong><p>{o.pickup.name} → {o.destination.name}</p><p>{money(o.total)} · {o.payment}</p>
        <button className="secondary-button" disabled={!state.driverOnline || !!active || stages.indexOf(o.stage) !== 0} onClick={() => advance(o.id)}>Terima order</button></div>) :
        <p className="empty-inline">Belum ada pesanan yang menunggu driver.</p>}
    </section></div>
  </div>;
}

