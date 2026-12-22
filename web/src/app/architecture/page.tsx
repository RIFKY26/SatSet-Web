import { Layers3, ArrowRight, UserRound, MapPin, Bike, Route, ClipboardList, Wallet, Ticket, Bell, Star, KeyRound } from "lucide-react";
const services = [
  { name: "auth_service", icon: KeyRound, desc: "Identitas login menggunakan email.", fields: "User · id, email" },
  { name: "user_service", icon: UserRound, desc: "Profil dan identitas pengguna.", fields: "User · id, username, full_name" },
  { name: "driver-service", icon: Bike, desc: "Status koneksi dan ketersediaan driver.", fields: "Driver · id, connection_status, availability_status" },
  { name: "location-service", icon: MapPin, desc: "Lokasi driver dan pencarian di sekitar titik.", fields: "DriverLocation · driver_id, latitude, longitude" },
  { name: "matching-service", icon: Route, desc: "Mencocokkan order dengan driver terdekat.", fields: "MatchRequest · order_id, latitude, longitude; MatchResponse · driver_id, eta" },
  { name: "order-service", icon: ClipboardList, desc: "Membuat dan menyimpan pesanan.", fields: "Order · order_id, user_id, item, status" },
  { name: "payment-service", icon: Wallet, desc: "Mencatat transaksi pembayaran order.", fields: "Transaction · transaction_id, order_id, amount, status, payment_method" },
  { name: "promo_service", icon: Ticket, desc: "Menghitung diskon dan mengelola kuota promo.", fields: "Promo · promo_code, min_order_value, discount_percent, quota_remaining" },
  { name: "notification", icon: Bell, desc: "Mencatat pemberitahuan untuk pengguna.", fields: "Notification · user_id, title, message, is_read" },
  { name: "rating", icon: Star, desc: "Menyimpan penilaian dan ulasan driver.", fields: "Rating · order_id, driver_id, score, feedback" }
];
export default function Architecture() {
  return <div><div className="page-heading"><div className="eyebrow"><span className="eyebrow-line"/> PORTOFOLIO</div><h1>Arsitektur SatSet</h1><p>Peta domain dari 10 layanan Go di repositori.</p></div>
    <section className="panel"><div className="panel-heading"><span className="panel-icon"><Layers3 size={20}/></span><h2>Alur pemesanan</h2></div>
      <p className="muted">Alur konseptual SatRide dan SatSend berdasarkan domain layanan. Demo web menjalankan alurnya secara lokal di browser.</p>
      <div className="flow">{["Pengguna", "Order", "Matching + lokasi", "Driver", "Pembayaran", "Notifikasi", "Rating"].map((s,i) => <span className="flow-step" key={s}>{i > 0 && <ArrowRight size={15}/>}<b>{s}</b></span>)}</div>
      <p className="field-hint">Auth dan profil mengenali pengguna. Promo dapat diterapkan sebelum pembayaran. Status perjalanan di demo diperluas menjadi lima tahap.</p>
    </section>
    <section className="home-section"><div className="section-title"><div><div className="eyebrow">DOMAIN</div><h2>10 microservice</h2></div></div>
      <div className="architecture-grid">{services.map(({name, icon: Icon, desc, fields}) => <article className="panel architecture-card" key={name}><span className="panel-icon"><Icon size={20}/></span><h3>{name}</h3><p>{desc}</p><small>{fields}</small></article>)}</div>
    </section></div>;
}

