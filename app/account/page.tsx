"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {useRouter} from "next/navigation";
import type {User} from "@supabase/supabase-js";
import {getSupabase} from "../lib/supabase";
import BottomNav from "../components/BottomNav";
export default function AccountPage(){
 const router=useRouter();const [user,setUser]=useState<User|null>(null);const [loading,setLoading]=useState(true);
 useEffect(()=>{const supabase=getSupabase();if(!supabase){setLoading(false);return;}supabase.auth.getUser().then(({data})=>{setUser(data.user);setLoading(false);});const {data:{subscription}}=supabase.auth.onAuthStateChange((_event,session)=>setUser(session?.user??null));return()=>subscription.unsubscribe();},[]);
 async function logout(){const supabase=getSupabase();if(supabase)await supabase.auth.signOut();router.push("/login");router.refresh();}
 return <main className="pageShell"><div className="contentWrap" style={{maxWidth:620}}><section className="panel" style={{marginTop:45}}><div className="eyebrow dark">KONT KLIYAN MYSTRO</div>{loading?<h1>Ap verifye kont ou...</h1>:!user?<><h1>Kont mwen</h1><p className="mutedText">Ou poko konekte. Konekte oswa kreye yon kont pou kontinye.</p><div style={{display:"flex",gap:12,flexWrap:"wrap"}}><Link className="solidButton" href="/login">Konekte</Link><Link className="tabButton" href="/register">Enskri gratis</Link></div></>:<><h1>Byenveni sou MYSTRO!</h1><p className="mutedText">Ou konekte kòm {user.user_metadata?.full_name||user.email}.</p><p className="warningNote">Imel: {user.email}<br/>Estati kont: Aktif</p><button className="solidButton" onClick={logout}>Dekonekte</button></>}</section></div><BottomNav/></main>;
}
