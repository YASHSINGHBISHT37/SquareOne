import { Link } from 'react-router-dom'
import { ArrowUpRight, Globe2, MapPin, Users } from 'lucide-react'

export default function Card({event}) {
  const d = event.data
  const ModeIcon = d.mode==='Online'?Globe2:MapPin
  return <Link to={'/event/'+event.id} className="group block overflow-hidden rounded-2xl border border-border-10 bg-surface shadow-sm transition hover:-translate-y-1 hover:border-accent/25 hover:shadow-lg motion-reduce:transform-none">
    <div className="relative overflow-hidden"><img alt="" src={d.bannerImg} className="aspect-[2.15] w-full object-cover transition duration-500 group-hover:scale-105 motion-reduce:transform-none"/>
    <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-surface px-2.5 py-1 text-xs font-semibold text-text"><ModeIcon size={13}/>{d.mode}</span></div>
    <div className="p-5"><h3 className="text-[23px] leading-tight font-bold">{d.title}</h3><p className="mt-1.5 truncate text-sm text-muted-text">{d.college}</p>
    {d.main?.find(section=>section.code==="Rounds & Stages")?.sub?.[0]?.startDate && <p className="mt-3 text-xs text-muted-text">Starts {d.main.find(section=>section.code==="Rounds & Stages").sub[0].startDate}</p>}<div className="mt-5 flex items-center justify-between border-t border-border-10 pt-3 text-sm text-muted-text"><span className="inline-flex items-center gap-2"><Users size={15}/>{d.members}</span><ArrowUpRight size={18} className="text-accent"/></div></div>
  </Link>
}
