import Link from "next/link";
import { ArrowRight } from "lucide-react";
export function SectionTitle({kicker,title,copy}:{kicker:string,title:string,copy?:string}){return <div className="section-title"><span className="eyebrow">{kicker}</span><h2>{title}</h2>{copy&&<p>{copy}</p>}</div>}
export function CTA({href,children,outline=false}:{href:string,children:React.ReactNode,outline?:boolean}){return <Link className={`cta ${outline?"outline":""}`} href={href}>{children}<ArrowRight size={18}/></Link>}
