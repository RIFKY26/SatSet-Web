"use client";
import { useState } from "react";
import Link from "next/link";
import { UserRound, Wallet, RotateCcw, LogOut } from "lucide-react";
import { useDemo } from "@/components/use-demo";
import { money, resetDemo, signOut } from "@/lib/satset-api";
export default function ProfilePage() {
  const state = useDemo(), [confirm, setConfirm] = useState(false);
  return <div className="narrow"><div className="page-heading"><div className="eyebrow"><span className="eyebrow-line"/> AKUN</div><h1>Profil demo</h1><p>Kelola identitas dan data simulasi lokal.</p></div>
    <div className="stack"><section className="panel"><div className="panel-heading"><span className="panel-icon"><UserRound size={20}/></span><h2>{state?.profile.name ?? "Tamu SatSet"}</h2></div>
      <p className="muted">{state?.profile.email || "Belum masuk ke akun demo"}</p>
      {state?.signedIn ? <button className="secondary-button" onClick={signOut}><LogOut size={16}/> Keluar demo</button> : <Link className="primary-button" href="/auth">Masuk demo</Link>}
    </section><section className="panel"><div className="panel-heading"><span className="panel-icon"><Wallet size={20}/></span><h2>SatPay Demo</h2></div><div className="balance">{money(state?.balance ?? 100000)}</div></section>
    <section className="panel"><div className="panel-heading"><span className="panel-icon"><RotateCcw size={20}/></span><h2>Reset data demo</h2></div>
      <p className="muted">Menghapus riwayat, profil, dan perubahan saldo pada browser ini.</p>
      {confirm ? <div className="button-row"><button className="danger-button" onClick={() => { resetDemo(); setConfirm(false); }}>Ya, reset data</button><button className="secondary-button" onClick={() => setConfirm(false)}>Batal</button></div> :
      <button className="secondary-button" onClick={() => setConfirm(true)}>Reset Data Demo</button>}
    </section></div></div>;
}

