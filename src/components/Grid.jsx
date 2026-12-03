import Card from './Card'

export default function Grid({items}) {return <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{items.map(event=><Card event={event} key={event.id}/>)}</div>}
