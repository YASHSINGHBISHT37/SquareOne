import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Pencil, Plus, Search, Users } from 'lucide-react'

export default function Dashboard({ hosted, groups }) {
    const [query, setQuery] = useState('')
    const [category, setCategory] = useState('')
    const categories = [...new Set(hosted.map(event => event.data.type).filter(Boolean))]
    const visible = hosted.filter(({ data }) => (!category || data.type === category) && data.title.toLowerCase().includes(query.trim().toLowerCase()))
    const seats = new Map()
    for (const group of groups) {
        if (group.confirmed) seats.set(group.event, (seats.get(group.event) || 0) + group.members.length)
    }

    return <section className="mx-auto w-full max-w-7xl pb-12 pt-10">
        <header className="flex flex-wrap items-end justify-between gap-4 border-b border-border-10 pb-6">
            <div><p className="mb-1 text-sm text-muted-text">Organizer dashboard</p><h1 className="font-dot text-5xl font-bold tracking-tight sm:text-6xl">My opportunities</h1></div>
            <Link to="/host" className="flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-white"><Plus size={16} /> Create event</Link>
        </header>

        <div className="my-6 flex flex-wrap items-center justify-between gap-4">
            <div aria-label="Event types" className="flex flex-wrap gap-2">
                {['', ...categories].map(type => <button key={type} aria-pressed={category === type} onClick={() => setCategory(type)} className="cursor-pointer rounded-full border border-border-10 px-3.5 py-1.5 text-sm aria-pressed:border-accent aria-pressed:bg-accent-soft aria-pressed:text-accent">{type || 'All events'}</button>)}
            </div>
            <label className="flex items-center gap-2 rounded-xl border border-border-10 bg-surface px-3 py-2 text-muted-text"><Search size={15} /><input aria-label="Search your events" placeholder="Search your events" value={query} onChange={e => setQuery(e.target.value)} className="w-44 text-sm text-text outline-none" /></label>
        </div>

        <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {visible.map(({ id, data, capacity }) => {
                const date = data.main?.find(s => s.code === 'Dates & Deadlines')?.sub.find(row => row.title?.toLowerCase() === 'event opens')?.date
                return <li key={id} className="flex flex-col overflow-hidden rounded-2xl border border-border-10 bg-surface">
                    <Link to={'/event/' + id} className="group block">
                        <img alt="" src={data.bannerImg} className="h-32 w-full object-cover" />
                        <div className="px-4 pt-4">
                            <p className="text-xs text-muted-text">{data.type} · {data.mode}</p>
                            <h2 className="mt-1 text-xl font-bold tracking-tight group-hover:text-accent">{data.title}</h2>
                        </div>
                    </Link>
                    <div className="flex flex-1 flex-wrap items-center justify-between gap-2 px-4 pb-4 pt-2 text-xs text-muted-text">
                        <span className="inline-flex items-center gap-1.5"><Users size={14} />{seats.get(id) || 0} / {capacity} seats confirmed</span>
                        {date && <span>{date}</span>}
                    </div>
                    <div className="flex items-center justify-between border-t border-border-10 bg-muted-bg px-4 py-2.5 text-sm">
                        <Link to={'/edit/' + id} aria-label={'Edit ' + data.title} className="inline-flex items-center gap-1.5 hover:text-accent"><Pencil size={14} />Edit</Link>
                        <Link to={'/manage/' + id} aria-label={'Manage ' + data.title} className="inline-flex items-center gap-1 font-semibold text-accent">Manage event <ArrowUpRight size={15} /></Link>
                    </div>
                </li>
            })}
        </ul>
        {!visible.length && <p className="py-8 text-sm text-muted-text">{hosted.length ? 'No events match your search or filter.' : 'Create your first event to start managing it here.'}</p>}
    </section>
}
