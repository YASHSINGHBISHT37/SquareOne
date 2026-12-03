import Details from '../pages/Details'

export default function Entries({ section }) {
    const { sub, code } = section
    if (typeof sub === 'string') return code === 'Details' ? <div className="rich" dangerouslySetInnerHTML={{ __html: sub }} /> : <p>{sub || 'Details to be announced.'}</p>
    return sub.length ? <ul className="grid gap-3">{sub.map((item, i) => <li key={i} className="rounded-r-lg border-l-2 border-accent/35 bg-muted-bg p-4">{item.img && <img src={item.img} alt="" className="mb-2 h-12" />}<strong>{item.title || item.name || item.question}</strong>{[item.prize, item.description, item.sub, item.date, item.startDate && [item.startDate, item.endDate].join(' — '), item.email, item.phoneNo, item.answer].filter(Boolean).map((s, j) => <p key={j}>{s}</p>)}</li>)}</ul> : <p>Details to be announced.</p>
}
