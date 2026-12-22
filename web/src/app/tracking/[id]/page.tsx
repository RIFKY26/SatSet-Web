"use client";
import { useParams } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, Bike, Check, Star, MapPin, Pause, Play } from "lucide-react";
import { useDemo } from "@/components/use-demo";
import MapView from "@/components/map";
import { advance, stages, stageLabels, updateOrder, money } from "@/lib/satset-api";
export default function Tracking() {
  const { id } = useParams<{id:string}>(), state = useDemo();
  const [score, setScore] = useState(5), [review, setReview] = useState(""), [now, setNow] = useState(0);
  useEffect(() => { const timer = window.setInterval(() => setNow(Date.now()), 500); return () => window.clearInterval(timer); }, []);
  const order = state?.orders.find(o => o.id === id);
  if (!state) return <p>Memuat pesanan…</p>;
  if (!order) return <div className="panel"><h1>Pesanan tidak ditemukan</h1><Link href="/orders" className="text-link">Lihat riwayat</Link></div>;
  const index = stages.indexOf(order.stage);
  const progress = index === 4 ? 1 : index === 3 ? Math.min(.95, Math.max(0,(now-order.updatedAt)/9000)) : 0;
  const submit = (e: FormEvent) => { e.preventDefault(); updateOrder(id, o => ({ ...o, rating: score, review })); };
  return <div><Link className="back-link" href="/orders"><ArrowLeft size={17}/> Riwayat pesanan</Link>
    <div className="page-heading"><div className="eyebrow"><span className="eyebrow-line"/> TRACKING</div><h1>Lacak pesanan</h1><p>Sat{order.service === "ride" ? "Ride" : "Send"} · {order.id}</p></div>
    <div className="booking-layout"><div className="stack">
      <section className="panel"><div className="panel-heading"><span className="panel-icon"><MapPin size={20}/></span><h2>Posisi perjalanan</h2><span className="status-pill push-right">{stageLabels[order.stage]}</span></div>
        <MapView pickup={order.pickup} destination={order.destination} driverProgress={index >= 1 ? progress : undefined}/>
        <div className="route-details"><p><b>Jemput</b> {order.pickup.name}</p><p><b>Tujuan</b> {order.destination.name}</p></div>
      </section>
      {order.stage === "COMPLETED" && <section className="panel"><h2>Rating & ulasan</h2>
        {order.rating ? <p className="success-text">Terima kasih! Penilaian {order.rating}/5 tersimpan. {order.review}</p> :
          <form onSubmit={submit}><div className="stars">{[1,2,3,4,5].map(n => <button type="button" key={n} aria-label={n+" bintang"} onClick={() => setScore(n)}><Star fill={n <= score ? "currentColor" : "none"}/></button>)}</div>
          <label className="field">Ulasan<textarea value={review} onChange={e => setReview(e.target.value)} rows={3} placeholder="Bagaimana pengalaman Anda?"/></label>
          <button className="primary-button">Simpan ulasan <Check size={17}/></button></form>}
      </section>}
    </div><section className="panel"><div className="panel-heading"><span className="panel-icon"><Bike size={20}/></span><h2>Status perjalanan</h2></div>
      <div className="timeline">{stages.map((s,i) => <div key={s} className={"timeline-item "+(i <= index ? "reached" : "")}><span className="timeline-dot">{i < index ? <Check size={13}/> : i+1}</span><div><strong>{stageLabels[s]}</strong><small>{s}</small></div></div>)}</div>
      {order.driver && <div className="driver-card"><span className="panel-icon"><Bike size={21}/></span><div><strong>{order.driver}</strong><small>Driver demo · B 1234 SAT</small></div></div>}
      <div className="price-lines"><div><span>Metode</span><strong>{order.payment}</strong></div><div className="total-line"><span>Total</span><strong>{money(order.total)}</strong></div></div>
      {index < 4 && <><p className="field-hint">Pembaruan otomatis berjalan saat mode driver offline dan aplikasi terbuka. Anda juga dapat melanjutkan manual.</p>
        <div className="button-row"><button className="secondary-button" onClick={() => advance(id)}>Status berikutnya</button>
        <button className="secondary-button" onClick={() => updateOrder(id,o => ({...o, auto: !o.auto, updatedAt: Date.now()}))}>{order.auto ? <Pause size={15}/> : <Play size={15}/>} {order.auto ? "Jeda" : "Otomatis"}</button></div></>}
    </section></div>
  </div>;
}

