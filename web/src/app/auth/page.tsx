"use client";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { UserRound, ArrowRight } from "lucide-react";
import { loginDemo, registerDemo } from "@/lib/satset-api";
export default function AuthPage() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState(""), [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();
  const submit = (e: FormEvent) => {
    e.preventDefault(); setError("");
    try {
      if (mode === "register") registerDemo(name, email);
      else loginDemo(email);
      router.push("/profile");
    } catch (err) { setError(err instanceof Error ? err.message : "Akun demo gagal dibuka."); }
  };
  return <div className="narrow"><div className="page-heading"><div className="eyebrow"><span className="eyebrow-line"/> AKUN DEMO</div><h1>Selamat datang</h1><p>Gunakan identitas simulasi untuk menjelajahi SatSet.</p></div>
    <section className="panel"><div className="panel-heading"><span className="panel-icon"><UserRound size={20}/></span><h2>{mode === "login" ? "Masuk demo" : "Daftar demo"}</h2></div>
      <div className="segmented"><button className={mode === "login" ? "segment-active" : ""} onClick={() => setMode("login")}>Masuk</button><button className={mode === "register" ? "segment-active" : ""} onClick={() => setMode("register")}>Daftar</button></div>
      <form onSubmit={submit}>{mode === "register" && <label className="field">Nama demo<input required value={name} onChange={e => setName(e.target.value)} placeholder="Nama Anda"/></label>}
      <label className="field">Email demo<input required type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="nama@example.com"/></label>
      <p className="field-hint">Identitas disimpan di browser ini. Gunakan data contoh.</p>
      {error && <p className="error-text">{error}</p>}
      <button className="primary-button full-width">{mode === "login" ? "Masuk demo" : "Buat akun demo"} <ArrowRight size={17}/></button></form>
    </section></div>;
}

