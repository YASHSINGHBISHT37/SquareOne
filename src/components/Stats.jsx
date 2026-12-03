

export default function Stats({ p }) { return <dl className="my-3 grid grid-cols-3 gap-3">{['Hackathons', 'Projects', 'Prizes'].map((name, i) => <div key={name}><dt className="text-xs font-medium text-muted-text">{name}</dt><dd className="mt-1 text-2xl font-bold text-accent">{p.stats[i]}</dd></div>)}</dl> }
