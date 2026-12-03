import Register from './Register'
import ButtonLink from '../components/ButtonLink'
import Entries from '../components/Entries'
import { wrap } from '../layout'
import DetailPage from './DetailPage'

export default function Details() {
    const d = event.data
    return <>
    <DetailPage/>
        {/* <img src={d.bannerImg} alt="" className="h-52 w-full rounded-3xl object-cover sm:h-72" />
        <div className="my-7 flex flex-wrap items-center justify-between gap-4">
            <div>{d.logoImg && <img src={d.logoImg} className="h-14" alt="Organizer logo" />}
                <p className="mb-2 font-semibold" style={{ color: d.theme }}>{d.mode} · {d.members}</p>
                <h1 className="text-5xl font-bold">{d.title}</h1>
                <p className="mt-2">{d.college} · {d.location}</p>
            </div>
            <ButtonLink to={'/register/' + event.id}>Register</ButtonLink>
        </div>
        <div className="grid items-start gap-6 md:grid-cols-[210px_1fr]">
            <aside className="grid gap-1 self-start border-l-2 border-accent pl-3 md:sticky md:top-20">
                {d.main.map(s => <button className="rounded-md px-2 py-1.5 text-left text-sm font-medium text-muted-text hover:bg-accent-soft hover:text-accent" key={s.code} onClick={() => document.getElementById(s.code)?.scrollIntoView()}>{s.head}</button>)}
            </aside>
            <div className="grid gap-4">{d.main.map(s => <section id={s.code} key={s.code} className="scroll-mt-24 border-t border-border-20 py-6">
                <h2 className="mb-3 text-2xl font-bold">{s.head}</h2>
                <Entries section={s} />
            </section>
            )}
            </div>
        </div> */}
    </>
}
