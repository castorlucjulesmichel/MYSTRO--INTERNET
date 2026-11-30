"use client";
import { useState } from "react";
import Link from "next/link";
import { getSupabase } from "../lib/supabase";
import "../auth.css";

export default function RegisterPage() {
  const [name,setName]=useState("");
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [busy,setBusy]=useState(false);
  const [message,setMessage]=useState("");
  const ready=Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
  async function submit(e:React.FormEvent<HTMLFormElement>){
    e.preventDefault();setMessage("");
    const supabase=getSupabase();
    if(!supabase){setMessage("Enskripsyon an poko aktive. Administratè a dwe konekte bazdone sekirize MYSTRO an.");return;}
    if(password.length<8){setMessage("Modpas la dwe gen omwen 8 karaktè.");return;}
    setBusy(true);
    const {error}=await supabase.auth.signUp({email,password,options:{data:{full_name:name.trim()},emailRedirectTo:window.location.origin+"/MYSTRO--INTERNET/login/"}});
    setBusy(false);
    setMessage(error?error.message:"Kont ou kreye. Tcheke imel ou pou konfime adrès la anvan ou konekte.");
  }
  async function resendConfirmation(){
    setMessage("");
    const supabase=getSupabase();
    if(!supabase){setMessage("Koneksyon Supabase la pa disponib.");return;}
    if(!email.trim()){setMessage("Antre adrès imel ou anvan.");return;}
    setBusy(true);
    const {error}=await supabase.auth.resend({type:"signup",email:email.trim(),options:{emailRedirectTo:window.location.origin+"/MYSTRO--INTERNET/login/"}});
    setBusy(false);
    setMessage(error?error.message:"Nou voye yon nouvo imel konfimasyon. Tcheke bwat resepsyon ou ak Spam.");
  }
  return <main className="authPage"><section className="authCard"><Link href="/" className="authBrand">MYSTRO <span>INTERNET</span></Link><div className="authEyebrow">KREYE KONT KLIYAN</div><h1>Enskri sou MYSTRO</h1><p className="authIntro">Kreye kont ou pou jere plan entènèt ak kòmann ou yo.</p>
  {!ready&&<div className="authNotice">Sistèm enskripsyon reyèl la pare, men li bezwen koneksyon ak bazdone Supabase pou aktive.</div>}
  <form onSubmit={submit}><label>Non konplè<input required autoComplete="name" value={name} onChange={e=>setName(e.target.value)} placeholder="Non ou"/></label><label>Adrès imel<input required type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="ou@egzanp.com"/></label><label>Modpas<input required type="password" minLength={8} autoComplete="new-password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Omwen 8 karaktè"/></label><button disabled={busy} className="authSubmit">{busy?"Ap kreye kont...":"Kreye kont mwen"}</button></form>
  {message&&<p className="authMessage" role="status">{message}</p>}<button type="button" disabled={busy} className="authSubmit" onClick={resendConfirmation}>Voye imel konfimasyon an ankò</button><p className="authSwitch">Ou deja gen kont? <Link href="/login">Konekte</Link></p><Link href="/" className="authBack">← Retounen akèy la</Link></section></main>;
}
