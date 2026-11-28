"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Globe2, Wifi, Smartphone, ShieldCheck, Search, ChevronDown, Menu, Zap, CircleHelp, Languages } from "lucide-react";

const destinations = [
  { name: "Haiti", region: "Caribbean", flag: "🇭🇹", plans: "Data top-up availability depends on operator" },
  { name: "United States", region: "North America", flag: "🇺🇸", plans: "eSIM and supported mobile data plans" },
  { name: "France", region: "Europe", flag: "🇫🇷", plans: "eSIM plans available from providers" },
  { name: "Dominican Republic", region: "Caribbean", flag: "🇩🇴", plans: "Check compatible networks and bundles" },
  { name: "Canada", region: "North America", flag: "🇨🇦", plans: "eSIM and supported mobile data plans" },
  { name: "Spain", region: "Europe", flag: "🇪🇸", plans: "eSIM plans available from providers" }
];

const copy = {
  English: { tag: "GLOBAL CONNECTIVITY, MADE SIMPLE", title: "Your internet.\nYour world.", sub: "Find mobile data and travel connectivity options for the places that matter to you.", destination: "Where do you need internet?", search: "Search a country", explore: "Explore destinations", how: "How MYSTRO works", steps: ["Choose your destination", "Compare available options", "Pay securely and follow activation"], note: "Availability, network coverage and device compatibility vary by destination and provider." },
  Français: { tag: "LA CONNECTIVITÉ MONDIALE, EN TOUTE SIMPLICITÉ", title: "Votre internet.\nVotre monde.", sub: "Trouvez des forfaits mobiles et des options de connexion pour vos destinations.", destination: "Dans quel pays avez-vous besoin d'internet ?", search: "Rechercher un pays", explore: "Explorer les destinations", how: "Comment fonctionne MYSTRO", steps: ["Choisissez votre destination", "Comparez les offres disponibles", "Payez en sécurité et suivez l'activation"], note: "La disponibilité, la couverture réseau et la compatibilité varient selon le pays et le fournisseur." },
  Kreyòl: { tag: "KONEKSYON MONDYAL SAN KONPLIKASYON", title: "Entènèt ou.\nMond ou.", sub: "Jwenn plan done mobil ak opsyon koneksyon pou kote ou bezwen ale.", destination: "Nan ki peyi ou bezwen entènèt?", search: "Chèche yon peyi", explore: "Dekouvri peyi yo", how: "Kijan MYSTRO fonksyone", steps: ["Chwazi destinasyon ou", "Konpare opsyon ki disponib yo", "Peye an sekirite epi swiv aktivasyon an"], note: "Disponibilite, kouvèti rezo ak konpatibilite telefòn depann de peyi a ak founisè a." },
  Español: { tag: "CONECTIVIDAD GLOBAL, DE FORMA SENCILLA", title: "Tu internet.\nTu mundo.", sub: "Encuentra datos móviles y opciones de conectividad para tus destinos.", destination: "¿En qué país necesitas internet?", search: "Buscar un país", explore: "Explorar destinos", how: "Cómo funciona MYSTRO", steps: ["Elige tu destino", "Compara las opciones disponibles", "Paga de forma segura y sigue la activación"], note: "La disponibilidad, cobertura y compatibilidad dependen del destino y del proveedor." }
};

type Language = keyof typeof copy;

export default function Home() {
  const [language, setLanguage] = useState<Language>("Kreyòl");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);
  const t = copy[language];
  const filtered = useMemo(() => destinations.filter(d => d.name.toLowerCase().includes(query.toLowerCase())), [query]);

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#"><span className="brandMark"><Globe2 size={25}/></span><span><b>MYSTRO</b><strong>INTERNET</strong></span></a>
        <nav className={mobileMenu ? "nav open" : "nav"}><a href="#destinations">{t.explore}</a><a href="#how">{t.how}</a><a href="#help">Support</a></nav>
        <div className="headerActions"><Languages size={17}/><select aria-label="Language" value={language} onChange={e=>setLanguage(e.target.value as Language)}>{Object.keys(copy).map(l=><option key={l}>{l}</option>)}</select><button className="login" onClick={()=>alert("Customer sign-in will be enabled in the account phase.")}>Sign in</button></div>
        <button className="menuButton" aria-label="Open menu" onClick={()=>setMobileMenu(!mobileMenu)}><Menu/></button>
      </header>

      <section className="hero">
        <div className="heroGlow"/>
        <div className="heroContent">
          <div className="eyebrow"><span/> {t.tag}</div>
          <h1>{t.title.split("\n").map((line,i)=><span key={i}>{line}<br/></span>)}</h1>
          <p className="heroSub">{t.sub}</p>
          <div className="searchPanel">
            <label>{t.destination}</label>
            <div className="searchRow"><Search size={20}/><input value={query} onChange={e=>{setQuery(e.target.value);setSelected("");}} placeholder={t.search}/><ChevronDown size={18}/></div>
            {query && <div className="suggestions">{filtered.map(d=><button key={d.name} onClick={()=>{setSelected(d.name);setQuery(d.name);}}><span>{d.flag}</span><span>{d.name}</span><small>{d.region}</small></button>)}{filtered.length===0&&<p>No matching destination in this demo.</p>}</div>}
            <button className="primary" onClick={()=>document.getElementById("destinations")?.scrollIntoView({behavior:"smooth"})}>{t.explore}<ArrowRight size={18}/></button>
          </div>
          <div className="trust"><span><ShieldCheck size={16}/> Secure checkout design</span><span><Globe2 size={16}/> Worldwide destination search</span></div>
        </div>
        <div className="heroVisual"><div className="orbit orbitOne"/><div className="orbit orbitTwo"/><div className="planet"><Globe2 size={112} strokeWidth={1.1}/></div><div className="floatCard"><span className="signal"><Wifi size={19}/></span><div><b>Stay connected</b><small>Where coverage is available</small></div><Zap className="zap" size={20}/></div><div className="miniCard"><span>🌍</span><div><b>Global plans</b><small>Explore destinations</small></div></div></div>
      </section>

      <section className="features"><div><span><Globe2/></span><b>Explore globally</b><small>Browse destinations and supported networks.</small></div><div><span><Smartphone/></span><b>Choose your device option</b><small>eSIM or existing SIM data top-up, where supported.</small></div><div><span><ShieldCheck/></span><b>Track every order</b><small>Follow payment and activation status.</small></div></section>

      <section className="destinations section" id="destinations"><div className="sectionHead"><div><div className="eyebrow dark">MYSTRO DESTINATIONS</div><h2>{t.explore}</h2><p>Sample destinations for the interface preview. Live offers will appear after provider integration.</p></div><span className="count">GLOBAL CATALOGUE</span></div><div className="destinationGrid">{destinations.map(d=><article className="destinationCard" key={d.name}><div className="countryTop"><span className="flag">{d.flag}</span><span className="countryRegion">{d.region}</span></div><h3>{d.name}</h3><p>{d.plans}</p><button onClick={()=>{setSelected(d.name);setQuery(d.name);window.scrollTo({top:0,behavior:"smooth"});}}>View destination <ArrowRight size={16}/></button></article>)}</div></section>

      <section className="how section" id="how"><div className="eyebrow dark">SIMPLE STEPS</div><h2>{t.how}</h2><div className="steps">{t.steps.map((s,i)=><div className="step" key={s}><span>0{i+1}</span><h3>{s}</h3></div>)}</div><p className="disclaimer">{t.note}</p></section>

      <footer id="help"><a className="brand footerBrand" href="#"><span className="brandMark"><Globe2 size={22}/></span><span><b>MYSTRO</b><strong>INTERNET</strong></span></a><p>Your Internet. Your World.</p><div>© {new Date().getFullYear()} MYSTRO INTERNET</div></footer>
    </main>
  );
}
