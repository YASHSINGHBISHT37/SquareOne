import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, ChevronRight } from 'lucide-react'

export default function Home({ events, people }) {
  const [index, setIndex] = useState(0)
  const featured = events[index % events.length]

  const hottest = ['defi-security-summit-2026', 'devcon-8', 'metro-mobility-lab', 'campus-sound-lab']
    .map(id => events.find(event => event.id === id)).filter(Boolean)
  const spotlight = [
    { title: 'Metro Route Explorer', disc: 'Compare routes and interchanges.', img: '/images/community.jpg', owner: 'meera', likes: 107 },
    { title: 'Keyboard Campus', disc: 'A keyboard-first student portal.', img: '/images/design.jpg', owner: 'kabir', likes: 64 },
    { title: 'Campus Soundboard', disc: 'Turn everyday samples into music.', img: '/images/tech.jpg', owner: 'tara', likes: 38 },
  ]
  return <>

    <div className='flex flex-col gap-20'>
      <div className='borde border-border-10 my-20'>
        <h1 className='font-bold text-9xl font-dot text-center tracking-tight'>Hackathons for student builders.</h1>
        <p className="text-center text- text-muted-text">Find a challenge, bring your team, and build something together. Or open your own hackathon to the community.</p>

        <div className='flex items-center  justify-center gap-3 mt-16'>
          <Link to="/discover" className="cursor-pointer bg-muted-b border rounded-xl text-accent tracking-tight border-accent/50 p-2 px-4">Explore hackathon</Link>
          <Link to="/host" className="cursor-pointer rounded-xl bg-linear-to-tr from-text via-accent text-white tracking-tight border-border-10 p-2 px-4">Host an event</Link>
        </div>
      </div>

      <section className="grid items-center gap-7 rounded-3xl bg-[#101a39] p-6 text-bg sm:p-9 md:grid-cols-[1fr_.92fr] md:gap-12 lg:gap-14 lg:p-11">
        <div className='f'>
          <h1 className="font-dot text-[clamp(3.25rem,6.9vw,6rem)] leading-[.98] font-semibold tracking-[-.07em]">Hackathons for
            <span className="text-accent ml-6">student builders.</span>
          </h1>

          <p className="mt-24 max-w-md text-lg leading-5 text-white/75">Find a challenge, bring your team, and build something together. Or open your own hackathon to the community.</p>

          <div className='flex items-center gap-3 mt-4'>
            <Link to="/discover" className="cursor-pointer bg-muted-b border rounded-xl text-bg tracking-tight border-bg/20 p-2 px-4 font-bold tracking-wide flex items-center gap-2">Explore hackathon <ArrowRight size={17} /></Link>
            <Link to="/host" className="cursor-pointer rounded-xl bg-bg border border-border-10 from-accent text-text tracking-tight font-bold tracking-wide p-2 px-4 flex items-center gap-2">Host an event  <ArrowUpRight size={15} /></Link>
          </div>
        </div>

        {featured && <div className="min-w-0"><div className="mb-2 flex items-center justify-between">
          <h2 className="text-xs font-bold uppercase tracking-[.16em]">Featured hackathon</h2>
          <div className="flex items-center gap-3 text-xs tabular-nums"><span>{index + 1} / {events.length}</span>{events.length > 1 && <button aria-label="Next featured hackathon" className="rounded-full border border-white/20 bg-white/10 p-2 hover:text-accent" onClick={() => setIndex((index + 1) % events.length)}>
            <ArrowRight size={15} /></button>}</div>
        </div>
          <Link to={'/event/' + featured.id} className="group block overflow-hidden rounded-xl bg-accent text-on-accent"><img src={featured.data.bannerImg} alt="" className="h-44 w-full object-cover sm:h-56 lg:h-60" /><div className="flex items-center justify-between gap-4 border-t border-dashed border-on-accent/70 px-5 py-4 sm:px-7 sm:py-5"><div><p className="text-xs font-semibold">{featured.data.mode} · {featured.data.members}</p><h3 className="mt-1 text-2xl font-semibold sm:text-3xl">{featured.data.title}</h3></div><ArrowUpRight size={26} /></div></Link></div>}
      </section>

      <div className=' flex justify-between w-full gap-6'>
        <div className='overflow-clip rounded-3xl relative w-sm h-auto flex items-end'>
          <img src="event-illustration.webp" className=' absolute w-full h-full left-0 object-cover' />

          <div className='relative text-bg p-4'>
            <h1 className='text-5xl font-bold font-dot mb-5'>Need a break from building?</h1>
            <p className='text- leading-5 text-white/50'>Indulge in the hottest events happening around the globe and mellow out.</p>
          </div>
        </div>

        <div className=' borde border-border-10 rounded-3xl flex-1 bg-muted-b flex flex-col jus gap-4'>
          <h1 className='text-3xl font-dot text-muted-text font-bold'>Hottest events</h1>

          {hottest.map(({ id, data: item }) => (
            <Link key={id} to={'/event/' + id} className='flex border gap-6 border-border-10 p-3 h-full rounded-3xl bg-muted-bg cursor-pointer group'>
              <div className=' overflow-clip rounded-2xl w-90 aspect-square border border-border-10'>
                <img src={item.bannerImg} className='group-hover:scale-107 w-full h-full object-cover transition-all ease-in-out duration-400' />
              </div>

              <div className='py-2 flex gap- flex-col justify-between pr-10'>
                <div>
                  <h1 className='text-3xl font-bold'>{item.title}</h1>
                  <div className='flex items-center gap-2 text-sm text-muted-text mb-2'>
                    <i className='ph ph-map-pin'></i>
                    <p className=''>{item.location}</p>
                  </div>

                  <p className='text-sm text-muted-text'>{item.main.find(section => section.code === 'Overview')?.sub}</p>
                </div>

                <div className='flex'>
                  <div className=' border flex items-center gap-3 border-border-10 rounded-lg bg-bg p-1 text-xs px-3'>
                    <i className='ph ph-calendar-blank'></i>
                    <h1>{item.date}</h1>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>

      

      <div className=' flex justify-between w-full gap-6'>


        <div className=' borde border-border-10 rounded-3xl flex-1 bg-muted-b flex flex-col jus gap-4'>
          <h1 className='text-3xl font-dot text-muted-text font-bold'>Projects Spotlight</h1>

          {spotlight.map((item) => (
            <Link key={item.title} to={'/profile/' + item.owner} className='flex gap-4 cursor-pointer group w-full justify-between'>
              {/* project Img */}
              <div className=' overflow-clip rounded-2xl w-26 h-26 border border-border-10'>
                <img src={item.img} className='group-hover:scale-107 w-full object-cover transition-all ease-in-out duration-400' />
              </div>

              {/* profile */}
              <div className=' overflow-clip rounded-full w-26 h-26 border border-border-10'>
                <img src={item.img} className='group-hover:scale-107 w-full object-cover transition-all ease-in-out duration-400' />
              </div>

              <div className=' flex flex-1  justify-between border p-3 pl-5 rounded-3xl bg-muted-bg border-border-10 items-center'>

                <div>
                  <h1 className='text-xl font-bold'>{item.title}</h1>
                  <p className='text-muted-text text-sm'>{item.disc}</p>
                </div>

                <div className='border flex flex-col items-center justify-center w-18 h-18 aspect-square gap-2 border-border-10 bg-bg rounded-2xl'>
                  <i className='ph ph-heart-straight text-2xl'></i>
                  <h1 className='font-bold text-xl'>{item.likes}</h1>
                </div>

              </div>
            </Link>

          ))}
        </div>

        <div className='overflow-clip rounded-3xl relative w-md h-auto flex bg-[#3770FF]'>
          <div className='relative text-bg p-6'>
            <h1 className='text-[16vh] font-bold font-dot text-blue-200'>“</h1>
            <h1 className='text-6xl tracking-tight font-bold font-dot mb-5'>The best way to predict the future is to invent it.</h1>
            <p className='text- leading-5 text-white/50'>- Alan Kay</p>
          </div>
        </div>

      </div>
    </div>

   
  </>
}
