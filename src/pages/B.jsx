import {useState} from 'react'
import {Link} from 'react-router-dom'
import { Award, FolderKanban, Trophy } from 'lucide-react'

export default function B({ people }) {
    const cat = [
        { icon: Trophy, title: 'Hackathons' },
        { icon: FolderKanban, title: 'Projects' },
        { icon: Award, title: 'Prizes' },
    ]
    const HackathonIcon = cat[0].icon
    const ProjectIcon = cat[1].icon
    const PrizeIcon = cat[2].icon

    const [query, setQuery] = useState('')
    const [metric, setMetric] = useState(0)
    const [page, setPage] = useState(1)
    const sort = ['Hackathons attended', 'Projects submitted', 'Prizes received']
    const rank = index => [...people].sort((a,b) => (b.stats?.[index] || 0) - (a.stats?.[index] || 0))
    const results = rank(metric).filter(p => (p.name + ' ' + p.skills).toLowerCase().includes(query.trim().toLowerCase()))
    const numbers = Array.from({ length: Math.ceil(results.length / 4) }, (_, i) => i + 1)
    const leaderboards = [
        { icon: HackathonIcon, title: 'Most hackathons attended', description: 'Builders who have joined the most hackathons on SquareOne.', stat: 0, label: 'Hackathons', color: 'bg-blue-400' },
        { icon: ProjectIcon, title: 'Most projects built', description: 'Builders with the most projects submitted on SquareOne.', stat: 1, label: 'Projects', color: 'bg-yellow-400' },
        { icon: PrizeIcon, title: 'Most prizes received', description: 'Builders recognized with the most prizes at SquareOne hackathons.', stat: 2, label: 'Prizes', color: 'bg-pink-400' },
    ]
    return (
        <div className='flex flex-col gap-10'>
            <div className=''>
                <h1 className='text-6xl font-bold font-dot'>Builders</h1>
                <p className="text-sm text-muted-text">Find a challenge, bring your team, and build something together. Or open your own hackathon to the community.</p>
            </div>



            <div className='flex justify-between items-center'>
                <div className='flex flex-col gap-2'>
                    <h1 className='text-muted-text text-sm tracking-wide'>Find a builder</h1>

                    <div className='border border-border-10 rounded-2xl p-2 px-3 flex items-center gap-2 w-sm bg-surface'>
                        <i className='ph ph-magnifying-glass text-lg text-muted-text '></i>
                        <input value={query} onChange={e => {setQuery(e.target.value); setPage(1)}} className=' outline-none w-full' type="text" placeholder='Builder name or skill...' />
                        <i onClick={() => {setQuery(''); setPage(1)}} className='ph ph-x text-muted-text text-lg cursor-pointer'></i>
                    </div>
                </div>

                <div className='flex flex-col items-end gap-2'>
                    <h1 className='text-muted-text text-sm tracking-wide'>Sort builders by:</h1>

                    <div className='flex items-center gap-1'>
                        {sort.map((item, i) => (
                            <div key={item} onClick={() => {setMetric(i); setPage(1)}} className='bg-surface rounded-full border border-border-10 p-1 px-3 cursor-pointer'>
                                <h1 className='text-xs tracking-wide text-muted-text'>{item}</h1>
                            </div>
                        ))}
                    </div>

                </div>
            </div>

            <div className='flex flex-col gap-4 my-8'>
                {!results.length && <p>No matching builders.</p>}
                {results.slice((page - 1) * 4, page * 4).map((person, i) => (
                    <Link key={person.id} to={'/profile/' + person.id} className='border border-border-10 p-2 px-2 rounded-l-full rounded-r-3xl bg-muted-bg flex gap-4 items-center relative z-100 justify-between'>
                        <div className=' absolute border border-border-10 rounded-t-xl p-2 w-10 py-0.5 pb-2 flex items-center bg-accent text-bg z-0 -top-1 right-0 -translate-x-1/2 -translate-y-1/2'>
                            <span className='text-xs'>#</span>
                            <span className='text-xl'>{(page - 1) * 4 + i + 1}</span>
                        </div>

                        {/* <div className=' absolute border border-border-10 rounded-l-xl p-0.5 px-2 pr-6 flex items-center bg-accent text-bg z-0 top-1/2 left-0 -translate-x-1/2 -translate-y-1/2'>
                            <span className='text-xs'>#</span>
                            <span className='text-xl'>{i+1}</span>
                        </div> */}

                        <div className='flex items-center gap-4 relative'>
                            <div className='w-16 aspect-square'>
                                <span className='grid h-full aspect-square place-items-center rounded-full bg-accent-soft text-accent font-bold'>{person.name.split(' ').map(n => n[0]).slice(0,2).join('')}</span>
                            </div>

                            <div className=''>
                                <h1 className='text-2xl font-bold'>{person.name}</h1>
                                <p className='text-muted-text text-sm leading-4'>{person.skills}</p>
                            </div>
                        </div>

                        <div className='grid grid-cols-3 gap-2 relative'>
                            {cat.map((item, stat) => (
                                <div key={item.title} className='border border-border-10 p-2 rounded-2xl bg-bg'>
                                    <div className='flex items-center gap-3'>
                                        <div className='grid w-12 aspect-square shrink-0 place-items-center rounded-xl border border-border-10 bg-accent-soft text-accent'>
                                            <item.icon size={20} strokeWidth={1.8} aria-hidden="true" />
                                        </div>
                                        <div>
                                            <h1 className='text-xl font-bold'>{person.stats?.[stat] || 0}</h1>
                                            <h1 className='text-muted-text text-sm'>{item.title}</h1>
                                        </div>
                                    </div>
                                </div>
                            ))}

                        </div>
                    </Link>
                ))}
            </div>

            <div className=' flex items-center justify-center'>
                <div className='border p-1.5 rounded-full bg-muted-bg flex items-center gap-1 border-border-10'>
                    <div onClick={() => setPage(Math.max(1,page - 1))} className='border rounded-full flex cursor-pointer items-center justify-center bg-bg border-border-10 p-2 px-3'>
                        <i className='ph ph-caret-left text-'></i>
                    </div>

                    {numbers.map((item) => (
                        <div key={item} onClick={() => setPage(item)} className='border cursor-pointer rounded-full flex items-center justify-center bg-bg border-border-10 w-8 aspect-square'>
                            <h1 className='text-sm font-bold'>{item}</h1>
                        </div>
                    ))}

                    <div onClick={() => setPage(Math.max(1, Math.min(numbers.length, page + 1)))} className='border rounded-full flex cursor-pointer items-center justify-center bg-bg border-border-10 p-2 px-3'>
                        <i className='ph ph-caret-right text-'></i>
                    </div>
                </div>
            </div>

            <div className='grid grid-cols-1 items-stretch gap-4 md:grid-cols-3'>
                {leaderboards.map(({ icon: Icon, title, description, stat, label, color }) => (
                    <section key={title} className={`flex min-w-0 flex-col rounded-3xl border border-border-10 p-5 ${color}`}>
                        <h2 className='min-h-[3.75rem] text-2xl leading-tight font-bold font-dot'>{title}</h2>
                        <p className='mt-2 min-h-[2.5rem] text-sm leading-5 text-muted-text'>{description}</p>

                        <div className='mt-6 flex flex-col gap-2'>
                            {rank(stat).slice(0, 3).map(person => (
                                <Link key={person.id} to={'/profile/' + person.id} className='flex min-w-0 items-center gap-2 rounded-l-full rounded-r-2xl border border-border-10 bg-bg p-2'>
                                    <span className='grid size-8 shrink-0 place-items-center rounded-full bg-accent-soft text-xs font-bold text-accent'>
                                        {person.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
                                    </span>
                                    <span className='min-w-0 flex-1 truncate whitespace-nowrap text-sm font-bold' title={person.name}>{person.name}</span>
                                    <span className='flex shrink-0 items-center gap-2 rounded-xl border border-border-10 bg-muted-bg px-2 py-1.5'>
                                        <span className='grid size-8 place-items-center rounded-lg border border-border-10 bg-accent-soft text-accent'>
                                            <Icon size={17} strokeWidth={1.8} aria-hidden="true" />
                                        </span>
                                        <span className='min-w-[3.5rem]'>
                                            <span className='block text-lg font-bold leading-tight'>{person.stats?.[stat] || 0}</span>
                                            <span className='block text-xs leading-tight text-muted-text'>{label}</span>
                                        </span>
                                    </span>
                                </Link>
                            ))}
                        </div>
                    </section>
                ))}
            </div>

        </div>
    )
}
