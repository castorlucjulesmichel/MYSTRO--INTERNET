"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {useEffect,useState} from "react";
import {House,Globe2,ShoppingBag,Wallet,UserRound} from "lucide-react";

const labels={
 "Kreyòl":["Akèy","Plan","Acha","Bous","Profil"],
 "Français":["Accueil","Forfaits","Achats","Portefeuille","Profil"],
 English:["Home","Plans","Orders","Wallet","Profile"],
 Español:["Inicio","Planes","Compras","Billetera","Perfil"]
};
const items=[
 {href:"/",icon:House},
 {href:"/plans",icon:Globe2},
 {href:"/orders",icon:ShoppingBag},
 {href:"/wallet",icon:Wallet},
 {href:"/account",icon:UserRound}
];
export default function BottomNav(){
 const pathname=usePathname();
 const [lang,setLang]=useState<keyof typeof labels>("Kreyòl");
 useEffect(()=>{const sync=()=>{const saved=window.localStorage.getItem("mystro-language");if(saved&&saved in labels)setLang(saved as keyof typeof labels);};sync();window.addEventListener("mystro-language-change",sync);window.addEventListener("storage",sync);return()=>{window.removeEventListener("mystro-language-change",sync);window.removeEventListener("storage",sync);};},[]);
 return <nav className="bottomNav" aria-label="Customer navigation">{items.map((item,i)=>{const Icon=item.icon;const active=i===0?(pathname==="/"||pathname.endsWith("/MYSTRO--INTERNET/")):pathname.includes(item.href);return <Link key={item.href} href={item.href} className={active?"bottomNavItem active":"bottomNavItem"} aria-current={active?"page":undefined}><Icon size={21} strokeWidth={1.9}/><span>{labels[lang][i]}</span></Link>;})}</nav>;
}
