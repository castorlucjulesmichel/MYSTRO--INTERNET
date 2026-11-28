"use client";
import {useEffect,useMemo,useState} from "react";
import {LayoutDashboard,Users,Smartphone,ShoppingBag,Wallet,CreditCard,Settings,KeyRound,FileText,Bell,TrendingUp,Menu,Globe2,PackagePlus,Wifi,Trash2,Edit3,Power,Save,X} from "lucide-react";
type Plan={id:string;country:string;operator:string;gb:string;price:string;currency:string;duration:string;durationUnit:string;connection:string;description:string;active:boolean;createdAt:string};
const STORE="mystro-admin-plans";
const empty={country:"",operator:"",gb:"",price:"",currency:"USD",duration:"30",durationUnit:"days",connection:"eSIM",description:""};
const nav=[["Dashboard",LayoutDashboard],["Internet plans",Wifi],["Customers",Users],["eSIMs",Smartphone],["Orders",ShoppingBag],["Payment methods",CreditCard],["Wallet",Wallet],["API keys",KeyRound],["Reports",FileText],["Settings",Settings]];
export default function AdminPage(){
 const [active,setActive]=useState("Internet plans");const [items,setItems]=useState<Plan[]>([]);const [form,setForm]=useState(empty);const [editing,setEditing]=useState<string|null>(null);const [notice,setNotice]=useState("");
 useEffect(()=>{try{const raw=localStorage.getItem(STORE);if(raw)setItems(JSON.parse(raw));}catch{}},[]);
 const save=(next:Plan[])=>{setItems(next);localStorage.setItem(STORE,JSON.stringify(next));window.dispatchEvent(new Event("mystro-plans-updated"));};
 const update=(key:string,value:string)=>setForm(v=>({...v,[key]:value}));
 const submit=(e:React.FormEvent)=>{e.preventDefault();if(!form.country.trim()||!form.gb.trim()||!form.price.trim()||Number(form.price)<=0||Number(form.gb)<=0||Number(form.duration)<=0){setNotice("Tanpri ranpli peyi, GB, pri ak dire a avèk valè ki kòrèk.");return;}
 const record:Plan={...form,id:editing||crypto.randomUUID(),country:form.country.trim(),operator:form.operator.trim()||"All operators",createdAt:new Date().toISOString(),active:editing?items.find(x=>x.id===editing)?.active??true:true};
 save(editing?items.map(x=>x.id===editing?record:x):[record,...items]);setForm(empty);setEditing(null);setNotice(editing?"Plan an modifye avèk siksè.":"Nouvo plan an anrejistre.");};
 const edit=(p:Plan)=>{setEditing(p.id);setForm({country:p.country,operator:p.operator,gb:p.gb,price:p.price,currency:p.currency,duration:p.duration,durationUnit:p.durationUnit,connection:p.connection,description:p.description});setActive("Internet plans");window.scrollTo({top:0,behavior:"smooth"});};
 const remove=(id:string)=>{if(confirm("Èske ou vle efase plan sa a?"))save(items.filter(x=>x.id!==id));};
 const toggle=(id:string)=>save(items.map(x=>x.id===id?{...x,active:!x.active}:x));
 const fmt=(p:Plan)=>`${p.duration} ${p.durationUnit==="days"?"jou":p.durationUnit==="weeks"?"semèn":"mwa"}`;
 return <main className="adminShell"><aside className="adminSidebar"><div className="adminBrand"><span><Globe2/></span><b>MYSTRO <small>ADMIN</small></b></div><div className="adminMenuLabel">JESYON PLATFÒM NAN</div>{nav.map(([name,Icon])=>{const I=Icon as typeof LayoutDashboard;return <button key={name as string} onClick={()=>setActive(name as string)} className={active===name?"adminNav active":"adminNav"}><I size={17}/>{name as string}</button>})}<div className="adminSidebarFoot">MYSTRO INTERNET · GLOBAL</div></aside><section className="adminMain"><header className="adminTop"><button className="adminMobileMenu"><Menu/></button><div><small>ADMINISTRATION / MYSTRO INTERNET</small><h1>{active==="Internet plans"?"Jesyon plan entènèt":active}</h1></div><span className="adminBell"><Bell size={19}/></span><span className="adminUser">AD</span></header><div className="adminBody">
 {active==="Internet plans"?<>
 <div className="adminWelcome"><div><h2>Katalòg pwodwi entènèt</h2><p>Kreye epi jere plan kliyan yo ap kapab achte.</p></div><span className="adminRange">{items.length} plan anrejistre</span></div>
 <div className="adminPlanLayout"><form className="adminPanel adminPlanForm" onSubmit={submit}><div className="adminPanelHead"><div><b>{editing?"Modifye plan an":"Ajoute yon nouvo plan"}</b><small>Ranpli detay pwodwi a anba a</small></div><PackagePlus size={20}/></div>
 <div className="adminFormGrid">
 <label>Peyi *<input required value={form.country} onChange={e=>update("country",e.target.value)} placeholder="Egzanp: Haiti"/></label>
 <label>Operatè / Rezo<input value={form.operator} onChange={e=>update("operator",e.target.value)} placeholder="Egzanp: Digicel, Natcom"/></label>
 <label>Kantite done (GB) *<input required type="number" min="0.1" step="0.1" value={form.gb} onChange={e=>update("gb",e.target.value)} placeholder="Egzanp: 5"/></label>
 <label>Pri *<input required type="number" min="0.01" step="0.01" value={form.price} onChange={e=>update("price",e.target.value)} placeholder="Egzanp: 9.99"/></label>
 <label>Monnen<select value={form.currency} onChange={e=>update("currency",e.target.value)}><option value="USD">USD ($)</option><option value="HTG">HTG (G)</option><option value="EUR">EUR (€)</option><option value="DOP">DOP (RD$)</option></select></label>
 <label>Dire plan an *<input required type="number" min="1" step="1" value={form.duration} onChange={e=>update("duration",e.target.value)}/></label>
 <label>Inite dire<select value={form.durationUnit} onChange={e=>update("durationUnit",e.target.value)}><option value="days">Jou</option><option value="weeks">Semèn</option><option value="months">Mwa</option></select></label>
 <label>Kalite koneksyon<select value={form.connection} onChange={e=>update("connection",e.target.value)}><option>eSIM</option><option>SIM rechaj</option><option>eSIM + SIM</option></select></label>
 <label className="wide">Deskripsyon pwodwi<textarea rows={3} value={form.description} onChange={e=>update("description",e.target.value)} placeholder="Detay sou plan entènèt sa a..."/></label>
 </div>
 {notice&&<p className="adminNotice">{notice}</p>}
 <div className="adminFormActions"><button className="adminSave" type="submit"><Save size={16}/>{editing?"Sove chanjman":"Anrejistre plan an"}</button>{editing&&<button className="adminCancel" type="button" onClick={()=>{setEditing(null);setForm(empty);setNotice("");}}><X size={16}/> Anile</button>}</div>
 </form><aside className="adminPanel adminPlanHint"><Wifi size={26}/><b>Kijan sa fonksyone?</b><p>Chak plan ou anrejistre kòm yon pwodwi nan katalòg la. Plan ki aktive yo parèt pou kliyan yo sou paj Plan.</p><p>Ou ka modifye pri, kantite GB, dire oswa dezaktive yon pwodwi nenpòt lè.</p><div className="adminHintStat"><strong>{items.filter(x=>x.active).length}</strong><span>Plan aktif pou kliyan</span></div></aside></div>
 <div className="adminPanel adminPlanTable"><div className="adminPanelHead"><div><b>Tout plan yo</b><small>Pwodwi ou kreye epi anrejistre</small></div></div>
 {items.length===0?<div className="adminEmpty"><PackagePlus size={27}/><b>Poko gen plan anrejistre</b><small>Ranpli fòm ki anlè a pou kreye premye pwodwi entènèt ou.</small></div>:<div className="adminProductList">{items.map(p=><article className="adminProductRow" key={p.id}><div className="adminProductIcon"><Wifi/></div><div className="adminProductInfo"><b>{p.country} · {p.gb} GB</b><small>{p.operator} · {p.connection} · {p.duration} {p.durationUnit}</small></div><strong className="adminProductPrice">{p.currency} {p.price}</strong><span className={p.active?"adminStatus on":"adminStatus off"}>{p.active?"Aktif":"Inaktif"}</span><div className="adminProductActions"><button type="button" title="Modifye" onClick={()=>edit(p)}><Edit3 size={16}/></button><button type="button" title={p.active?"Dezaktive":"Aktive"} onClick={()=>toggle(p.id)}><Power size={16}/></button><button type="button" title="Efase" onClick={()=>remove(p.id)}><Trash2 size={16}/></button></div></article>)}</div>}</div>
 <p className="adminDisclaimer">Vèsyon demonstrasyon: done yo sere sou navigatè sa a. Pou kliyan atravè lemond wè menm katalòg la sou tout aparèy, n ap konekte yon bazdone ak kont administratè sekirize anvan lansman.</p>
 </>:<><div className="adminWelcome"><div><h2>{active}</h2><p>Seksyon sa a ap konekte ak sistèm administrasyon an nan pwochen etap yo.</p></div></div><div className="adminPanel adminEmpty"><Settings size={28}/><b>Modil sa a ap vini</b><small>Jesyon plan entènèt la deja disponib nan meni sa a.</small></div></>}
 </div></section></main>
}