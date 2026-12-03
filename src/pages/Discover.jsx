import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'


export default function Discover({ events }) {
  const [params] = useSearchParams()
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('')
  const [slide, setSlide] = useState('Grid')
  const [page, setPage] = useState(1)
  const items = events.filter(({ data }) =>
    (!params.get('type') || /hackathon/i.test(data.type + data.title)) &&
    (!filter || filter === data.mode || filter === (data.fee ? 'Paid' : 'Free')) &&
    [data.title, data.college, ...data.tags].join(' ').toLowerCase().includes(query.trim().toLowerCase()))
  const pages = Math.ceil(items.length / 6)
  const current = Math.min(page, pages) || 1
  const numbers = Array.from({ length: pages }, (_, i) => i + 1)
  const sort = ['Online', 'Offline', 'Hybrid', 'Paid', 'Free']
  return <>
    <div className='flex flex-col gap-10'>

      <div className=''>
        <h1 className='text-6xl font-bold font-dot'>{items.length} Events in India</h1>
        <p className="text-sm text-muted-text">Every hackathon we have run, from the first one in 2021 to whatever is next. Build something in a weekend with the community, for prizes and interviews.</p>
      </div>

      {/* SORT and SEARCH */}
      <div className='flex items-center'>
        {/* Sort */}
        <div className='flex flex-col gap-2 w-5xl h-auto'>
          <h1 className='text-muted-text text-sm tracking-wide'>Sort hackathon by:</h1>

          <div className='flex items-center gap-1'>
            {sort.map((item) => (
              <button key={item} aria-pressed={filter === item} onClick={() => { setFilter(filter === item ? '' : item); setPage(1) }} className='aria-pressed:bg-accent-soft bg-surface rounded-full border border-border-10 p-1 px-3 cursor-pointer'>
                <h1 className='text-xs tracking-wide text-muted-text'>{item}</h1>
              </button>
            ))}
          </div>
        </div>

        <div className='flex justify-end items-center gap-3'>
          <div className=' border border-border-10 rounded-2xl p-2 px-3 gap-2 bg-surface flex items-center'>
            <i className="ph ph-magnifying-glass text-muted-text"></i>
            <input value={query} onChange={e => { setQuery(e.target.value); setPage(1) }} type="text" className='text-sm outline-0 w-xs' placeholder='Search Hackathon...' />
          </div>

          <div className='flex relative borde border-border-10 bg-muted-b rounded-2xl px-1 p-1 text-xl border bg-surface' >
            <div className={`absolute top-1 bottom-1 w-[calc(50%-6px)] rounded-xl bg-accent border border-border-10 transition-all duration-300 ease-in-out ${slide === 'Grid' ? 'left-1' : 'left-[calc(50%+2px)]'}`} />
            <div onClick={() => setSlide('Grid')} className={`flex items-center gap-1 cursor-pointer border p-1 rounded-xl px-1.5 border-border-10/0 relative text-muted-text ${slide === 'Grid' ? 'text-white' : ''}`}>
              <i className="ph ph-squares-four"></i>
            </div>

            <div onClick={() => setSlide('List')} className={`flex items-center gap-1 cursor-pointer border p-1 rounded-xl px-1.5 border-border-10/0 relative text-muted-text ${slide === 'List' ? 'text-white' : ''}`}>
              <i className="ph ph-list-dashes"></i>
            </div>
          </div>
        </div>
      </div>

      {/* EVENTS */}
      <div className={'grid gap-4 ' + (slide === 'Grid' ? 'sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1')}>
        {!items.length && <p>No matching events.</p>}
        {items.slice((current - 1) * 6, current * 6).map(({ id, data: item }) => (
          <article key={id} className=' isolate relative border border-border-10 bg-muted-bg rounded-2xl overflow-clip cursor-pointer group hover:scale-102 transition-all ease-in-out duration-500'>

            {/* IMAGE */}
            <div className=' w-full h-40 overflow-clip absolute left-0 top-0 -z-1'>
              <img src={item.bannerImg} className='w-full h-full object-cover group-hover:scale-108  transition-all ease-in-out duration-500' />
              <span className='absolute top-2 left-2 bg-bg/70 backdrop-blur-xs text-xs px-2 py-0 rounded-lg border border-border-10'>{item.type}</span>
              <span className='absolute top-2 right-2 bg-bg/70 backdrop-blur-xs text-xs px-2 py-0 rounded-lg border border-border-10'>{item.mode}</span>
            </div>

            <div className='p-4 py-3 flex flex-col gap-3 relative mt-30'>

              <div className='flex justify-between items- w-full'>
                <div className='flex-1 pt-9'>
                  <Link to={'/event/' + id} className='after:absolute after:inset-0 text-xl font-bold tracking-tight w-80 leading-3 mb-0.5'>{item.title}</Link><br />
                  <span className='text-xs tracking-wide text-muted-text'>{item.college}</span>
                </div>
                <img src={item.logoImg || item.bannerImg} className='w-24 h-24 aspect-square rounded-2xl border-6 border-[#EFF0F1] object-cover' />

              </div>

              {/* TAGS */}
              <div className='flex flex-wrap gap-2'>
                {item.tags.map((t) => (
                  <span key={t} className='text-xs tracking-wide border border-dashed border-accent/50 rounded-lg px-2.5 py-1 bg-bg'>{t}</span>
                ))}
              </div>

              {/* BOTTOM */}
              <div className='pt-3 border-t border-border-10 flex flex-col gap-2 text-xs'>
                <div className='text-muted-text grid grid-cols-1 gap-1'>
                  <p className='flex items-center gap-1.5'><i className='ph ph-users text-md border rounded-md p-1 text-text bg-bg border-border-10'></i>{item.members}</p>
                  <p className='flex items-center gap-1.5'><i className='ph ph-map-pin text-md border rounded-md p-1 text-text bg-bg border-border-10'></i>{item.college}</p>
                </div>
              </div>

            </div>

            <div className='flex items-center pt-2 justify-between border-t border-border-10 bg-muted-bg text-xs w-full px-4 pr-2 pb-1'>
              <span className='text-accent'>{item.date || item.main.find(section => section.code === 'Dates & Deadlines')?.sub[0]?.date}</span>

              <div className='flex items-center gap-3 justify-end'>
                <h1>{item.mode}</h1>

                <Link to={'/register/' + id} className='relative border rounded-full p-1 px-3 text-xs bg-accent text-bg'>
                  <h1>Register</h1>
                </Link>
              </div>
            </div>

          </article>
        ))}
      </div>

      <div className=' flex items-center justify-center'>
        <div className='border p-1.5 rounded-full bg-muted-bg flex items-center gap-1 border-border-10'>
          <button aria-label="left" disabled={current <= 1} onClick={() => setPage(current - 1)} className='border rounded-full flex cursor-pointer items-center justify-center bg-bg border-border-10 p-2 px-3'><i className='ph ph-caret-left text-'></i></button>

          {numbers.map((item) => (
            <button key={item} aria-current={current === item ? 'page' : undefined} onClick={() => setPage(item)} className='aria-[current=page]:text-accent border cursor-pointer rounded-full flex items-center justify-center bg-bg border-border-10 w-8 aspect-square'>
              <h1 className='text-sm font-bold'>{item}</h1>
            </button>
          ))}

          <button aria-label="right" disabled={current >= pages} onClick={() => setPage(current + 1)} className='border rounded-full flex cursor-pointer items-center justify-center bg-bg border-border-10 p-2 px-3'><i className='ph ph-caret-right text-'></i></button>
        </div>
      </div>
    </div>
  </>
}
