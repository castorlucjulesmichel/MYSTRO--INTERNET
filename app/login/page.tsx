"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getSupabase } from "../lib/supabase";
import "../auth.css";

export default function LoginPage() {
  const router=useRouter();
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [busy,setBusy]=useState(false);
  const [message,setMessage]=useState("");
  const ready=Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
  async function submit(e:React.FormEvent<HTMLFormElement>){
    e.preventDefault();setMessage("");
    const supabase=getSupabase();
    if(!supabase){setMessage("Koneksyon reyèl la poko aktive. Bazdone sekirize MYSTRO a bezwen konfigire.");return;}
    setBusy(true);
    const {error}=await supabase.auth.signInWithPassword({email,password});
    setBusy(false);
    if(error){setMessage("Imel oswa modpas la pa kòrèk, oubyen imel la poko konfime.");return;}
    router.push("/account");router.refresh();
  }
  return <main className="authPage"><section className="authCard"><Link href="/" className="authBrand">MYSTRO <span>INTERNET</span></Link><div className="authEyebrow">KONT KLIYAN</div><h1>Bon retou!</h1><p className="authIntro">Konekte pou jwenn aksè ak kont ou ak kòmann ou yo.</p>
  {!ready&&<div className="authNotice">Paj koneksyon an pare. Pou koneksyon reyèl la mache, fòk administratè a aktive bazdone Supabase la.</div>}
  <form onSubmit={submit}><label>Adrès imel<input required type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="ou@egzanp.com"/></label><label>Modpas<input required type="password" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Modpas ou"/></label><button disabled={busy} className="authSubmit">{busy?"Ap konekte...":"Konekte"}</button></form>
  {message&&<p className="authMessage" role="status">{message}</p>}<p className="authSwitch">Ou poko gen kont? <Link href="/register">Enskri gratis</Link></p><Link href="/" className="authBack">← Retounen akèy la</Link></section></main>;
}
