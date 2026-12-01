"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, Globe2, Search, Wifi, RefreshCw, ShieldCheck, Smartphone } from "lucide-react";
import BottomNav from "../components/BottomNav";
import { getSupabase } from "../lib/supabase";

type EsimPlan = {
  packageCode?: string; slug?: string; name?: string; locationCode?: string;
  location?: string; description?: string; volume?: string | number;
  duration?: string | number; durationUnit?: string; price?: string | number;
  currencyCode?: string; retailPrice?: string | number; speed?: string;
  operatorList?: unknown[]; locationNetworkList?: unknown[];
};
const countries = [
  { name: "Ayiti", code: "HT", flag: "🇭🇹" }, { name: "Etazini", code: "US", flag: "🇺🇸" },
  { name: "Lafrans", code: "FR", flag: "🇫🇷" }, { name: "Repiblik Dominikèn", code: "DO", flag: "🇩🇴" },
  { name: "Kanada", code: "CA", flag: "🇨🇦" }, { name: "Espay", code: "ES", flag: "🇪🇸" },
  { name: "Meksik", code: "MX", flag: "🇲🇽" }, { name: "Brezil", code: "BR", flag: "🇧🇷" },
  { name: "Wayòm Ini", code: "GB", flag: "🇬🇧" }, { name: "Itali", code: "IT", flag: "🇮🇹" },
];
function textValue(value: unknown, fallback = "—") { return value === null || value === undefined || value === "" ? fallback : String(value); }

export default function EsimPage() {
  const [country, setCountry] = useState("HT");
  const [plans, setPlans] = useState<EsimPlan[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [loaded, setLoaded] = useState(false);
  const [query, setQuery] = useState("");
  const selected = countries.find(c => c.code === country);
  const filtered = useMemo(() => plans.filter(p => `${p.name ?? ""} ${p.location ?? ""} ${p.description ?? ""}`.toLowerCase().includes(query.toLowerCase())), [plans, query]);

  useEffect(() => { document.title = "eSIM | MYSTRO INTERNET"; }, []);

  async function loadCatalog() {
    setLoading(true); setError(""); setLoaded(false);
    try {
      const supabase = getSupabase();
      if (!supabase) throw new Error("Konfigirasyon Supabase la poko fini. Tanpri eseye ankò pita.");
      const { data: sessionData } = await supabase.auth.getSession();
      if (!sessionData.session) throw new Error("Ou dwe konekte sou kont MYSTRO ou pou chaje katalòg eSIM la. Konekte epi retounen sou paj sa a.");
      const { data, error: invokeError } = await supabase.functions.invoke("esim-catalog", { body: { locationCode: country } });
      if (invokeError) throw new Error(invokeError.message || "Nou pa rive kontakte sèvis eSIM la.");
      if (!data?.success) throw new Error(data?.error || "Founisè a poko voye katalòg la.");
      setPlans(Array.isArray(data.packages) ? data.packages : []);
      setLoaded(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Yon erè rive pandan chajman katalòg la.");
    } finally { setLoading(false); }
  }

  return <main className="pageShell">
    <header className="innerHeader">
      <Link className="brand" href="/"><span className="brandMark"><Globe2 /></span><span><b>MYSTRO</b><strong>INTERNET</strong></span></Link>
      <Link className="backLink" href="/plans"><ArrowLeft size={15} style={{verticalAlign:"middle"}}/> Retounen nan plan yo</Link>
    </header>
    <div className="contentWrap">
      <div className="eyebrow dark">MYSTRO · KONEKSYON MONDYAL</div>
      <h1 style={{fontSize:36,color:"var(--navy)",margin:"12px 0 8px"}}>Chwazi plan eSIM ou</h1>
      <p className="mutedText">Chwazi peyi destinasyon an pou chèche plan done eSIM founisè nou an ofri.</p>
      <div className="panel" style={{marginTop:24}}>
        <label className="fieldLabel" htmlFor="esimCountry">Peyi destinasyon</label>
        <div className="searchRow">
          <Globe2 size={18}/>
          <select id="esimCountry" value={country} onChange={e=>{setCountry(e.target.value);setPlans([]);setLoaded(false);setError("");}} style={{border:0,outline:0,background:"transparent",width:"100%",color:"var(--ink)",padding:12}}>
            {countries.map(c=><option key={c.code} value={c.code}>{c.flag} {c.name}</option>)}
          </select>
        </div>
        <button className="solidButton" onClick={loadCatalog} disabled={loading} style={{marginTop:14,width:"100%",justifyContent:"center",opacity:loading?.65:1}}>
          {loading?<RefreshCw size={16} className="spin"/>:<Search size={16}/>} {loading?"Ap chèche plan yo...":"Chèche plan eSIM"}
        </button>
      </div>
      {error&&<div className="panel" style={{marginTop:18,borderColor:"#f0c6c6",color:"#9b3030"}}><b>Nou poko ka chaje katalòg la</b><p>{error}</p><small>Fonksyon eSIM la dwe deplwaye sou Supabase epi kle founisè a dwe anrejistre an sekirite sou sèvè a.</small><p><Link href="/login" style={{color:"#078e68",fontWeight:800}}>Ale konekte</Link></p></div>}
      {loaded&&<div style={{marginTop:24}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,flexWrap:"wrap"}}><h2 style={{color:"var(--navy)"}}>{selected?.flag} Plan eSIM pou {selected?.name}</h2><span className="planTag">{filtered.length} plan jwenn</span></div>
        <div className="panel" style={{margin:"14px 0"}}><label className="fieldLabel" htmlFor="esimSearch">Chèche nan katalòg la</label><div className="searchRow"><Search size={17}/><input id="esimSearch" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Non plan oswa detay..."/></div></div>
        {filtered.length===0?<div className="emptyState"><Wifi size={26}/><h2>Pa gen plan eSIM ki parèt pou peyi sa a</h2><p>Sa pa vle di tout rezo yo pa gen sèvis. Katalòg founisè a poko retounen plan pou seleksyon sa a.</p></div>:
        <div className="catalogGrid">{filtered.map((p,i)=><article className="planCard customerPlanCard" key={p.packageCode||p.slug||i}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><span className="planTag">{textValue(p.location,selected?.name)}</span><span className="planTag">eSIM</span></div>
          <h2 style={{fontSize:21,margin:"16px 0 6px"}}>{textValue(p.name,"Plan done")}</h2>
          <p className="mutedText" style={{margin:"0 0 10px"}}>{textValue(p.volume,"Done pa presize")} {typeof p.volume==="number"?"GB":""} · {textValue(p.duration,"Dire pa presize")} {textValue(p.durationUnit,"")}</p>
          <div className="planPrice">{textValue(p.retailPrice,p.price===undefined?"Pri pa disponib":p.price)} {textValue(p.currencyCode,"")}</div>
          <div className="customerPlanDetails"><span><Smartphone size={14}/> eSIM</span><span><ShieldCheck size={14}/> {textValue(p.speed,"Rezo selon founisè")}</span></div>
          {p.description&&<p className="mutedText customerPlanDescription">{p.description}</p>}
          <p className="mutedText" style={{fontSize:11}}>Kòmann ak aktivasyon ap aktive apre koneksyon API kòmann lan ak peman an.</p>
        </article>)}</div>}
      </div>}
      <div className="panel" style={{marginTop:24}}><b>Enpòtan pou kliyan yo</b><p className="mutedText">eSIM se yon plan done dijital. Telefòn nan dwe sipòte eSIM epi li dwe debloke pou lòt rezo. Li pa ranplase nimewo Natcom oswa Digicel +509 kliyan an.</p></div>
    </div>
    <BottomNav/>
  </main>;
}
