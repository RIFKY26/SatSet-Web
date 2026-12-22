"use client";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, MapPin, Navigation, Wallet, Check, AlertCircle } from "lucide-react";
import MapView from "./map";
import { ServiceIcon } from "./brand";
import { createOrder, distanceKm, estimate, money, presets, vouchers, type Point, type Service } from "@/lib/satset-api";
import { useDemo } from "./use-demo";
export default function BookingForm({ service }: { service: Service }) {
  const router = useRouter(), state = useDemo();
  const [pickup, setPickup] = useState<Point>(presets[0]), [destination, setDestination] = useState<Point>(presets[1]);
  const [pickMode, setPickMode] = useState<"pickup" | "destination">("pickup");
  const [code, setCode] = useState(""), [payment, setPayment] = useState<"Tunai" | "SatPay Demo">("Tunai");
  const [notes, setNotes] = useState(""), [sender, setSender] = useState(""), [receiver, setReceiver] = useState("");
  const [phone, setPhone] = useState(""), [goods, setGoods] = useState(""), [weight, setWeight] = useState(1);
  const [error, setError] = useState("");
  const distance = distanceKm(pickup, destination), price = estimate(service, distance, weight, code);
  const validPromo = !code.trim() || price.discount > 0;
  const choose = (mode: "pickup" | "destination", value: string) => {
    const point = presets.find(p => p.name === value);
    if (point) (mode === "pickup" ? setPickup : setDestination)(point);
  };
  const submit = (e: FormEvent) => {
    e.preventDefault(); setError("");
    if (distance < .05) { setError("Pilih titik jemput dan tujuan yang berbeda."); return; }
    if (!validPromo) { setError("Kode promo tidak berlaku untuk estimasi ini."); return; }
    try {
      const order = createOrder({ service, pickup, destination, distance, ...price, promo: code.trim().toUpperCase(), payment, notes,
        ...(service === "send" ? { sender, receiver, phone, goods, weight } : {}) });
      router.push("/tracking/"+order.id);
    } catch (err) { setError(err instanceof Error ? err.message : "Pesanan gagal dibuat."); }
  };
  return <div>
    <Link className="back-link" href="/"><ArrowLeft size={17}/> Beranda</Link>
    <div className="page-heading"><div className="eyebrow"><span className="eyebrow-line"/> PEMESANAN</div><h1>Pesan Sat{service === "ride" ? "Ride" : "Send"}</h1><p>Atur lokasi dan detail pesanan simulasi Anda.</p></div>
    <form onSubmit={submit} className="booking-layout">
      <div className="stack">
        <section className="panel"><div className="panel-heading"><span className="panel-icon"><MapPin size={20}/></span><div><div className="eyebrow">LOKASI</div><h2>Titik perjalanan</h2></div></div>
          <div className="segmented">{(["pickup","destination"] as const).map(m => <button type="button" key={m} className={pickMode === m ? "segment-active" : ""} onClick={() => setPickMode(m)}>{m === "pickup" ? "Pilih jemput" : "Pilih tujuan"}</button>)}</div>
          <p className="field-hint">Pilih lokasi preset atau klik peta untuk mengatur {pickMode === "pickup" ? "titik jemput" : "tujuan"}.</p>
          <MapView pickup={pickup} destination={destination} onPick={(lat,lng) => {
            (pickMode === "pickup" ? setPickup : setDestination)({ name: "Titik peta " + lat.toFixed(4) + ", " + lng.toFixed(4), lat, lng });
          }}/>
          <div className="field-grid">
            {(["pickup","destination"] as const).map(mode => {
              const point = mode === "pickup" ? pickup : destination;
              return <label className="field" key={mode}>{mode === "pickup" ? "Titik jemput" : "Tujuan"}
                <select value={point.name} onFocus={() => setPickMode(mode)} onChange={e => choose(mode,e.target.value)}>
                  {!presets.some(p => p.name === point.name) && <option value={point.name}>{point.name}</option>}
                  {presets.map(p => <option key={p.name}>{p.name}</option>)}
                </select>
              </label>;
            })}
          </div>
          <div className="distance-note"><Navigation size={16}/> Jarak garis lurus {distance.toFixed(2)} km</div>
        </section>
        {service === "send" && <section className="panel"><div className="panel-heading"><span className="panel-icon"><ServiceIcon service="send"/></span><h2>Detail paket</h2></div>
          <div className="field-grid">
            <label className="field">Nama pengirim<input required value={sender} onChange={e => setSender(e.target.value)} placeholder="Nama pengirim"/></label>
            <label className="field">Nama penerima<input required value={receiver} onChange={e => setReceiver(e.target.value)} placeholder="Nama penerima"/></label>
            <label className="field">No. HP penerima<input required type="tel" pattern="[0-9+ ]{8,20}" value={phone} onChange={e => setPhone(e.target.value)} placeholder="08xxxxxxxxxx"/></label>
            <label className="field">Berat (kg)<input required type="number" min="0.1" max="50" step="0.1" value={weight} onChange={e => setWeight(Number(e.target.value))}/></label>
          </div>
          <label className="field">Deskripsi barang<input required value={goods} onChange={e => setGoods(e.target.value)} placeholder="Contoh: buku dan dokumen"/></label>
        </section>}
        <section className="panel"><h2>Catatan untuk driver</h2><label className="field">Catatan opsional<textarea value={notes} onChange={e => setNotes(e.target.value)} placeholder="Contoh: tunggu di pintu utama" rows={3}/></label></section>
      </div>
      <aside className="panel booking-summary"><div className="panel-heading"><span className="panel-icon"><Wallet size={20}/></span><h2>Ringkasan tarif</h2></div>
        <div className="summary-service"><span className={"service-icon "+service}><ServiceIcon service={service}/></span><strong>Sat{service === "ride" ? "Ride" : "Send"}</strong></div>
        <label className="field">Kode promo<input value={code} onChange={e => setCode(e.target.value.toUpperCase())} placeholder="Masukkan kode"/></label>
        <div className="voucher-chips">{vouchers.map(v => <button type="button" key={v.code} onClick={() => setCode(v.code)}>{v.code}</button>)}</div>
        {!validPromo && <p className="error-text">Kode tidak valid atau minimum tarif belum terpenuhi.</p>}
        <label className="field">Metode bayar<select value={payment} onChange={e => setPayment(e.target.value as typeof payment)}><option>Tunai</option><option>SatPay Demo</option></select></label>
        {payment === "SatPay Demo" && <p className="field-hint">Saldo: {money(state?.balance ?? 100000)}</p>}
        <div className="price-lines"><div><span>Estimasi tarif</span><strong>{money(price.fare)}</strong></div><div><span>Diskon</span><strong>−{money(price.discount)}</strong></div>
        <div className="total-line"><span>Total</span><strong>{money(price.total)}</strong></div></div>
        {error && <p className="error-text"><AlertCircle size={16}/> {error}</p>}
        <button className="primary-button full-width" type="submit">{validPromo && code ? <Check size={17}/> : null} Buat pesanan <ArrowRight size={18}/></button>
        <p className="field-hint">Tarif simulasi berdasarkan jarak Haversine dan berat paket.</p>
      </aside>
    </form>
  </div>;
}

