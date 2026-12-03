import React, { useState } from 'react'
import { useLayoutEffect } from 'react'

import { useRef } from 'react'
import useSaved from '../hooks/useSaved'
import { Link, useLocation } from "react-router-dom"

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-')

/* ---------------- FAQs ---------------- */
function FAQs({ data }) {
    const [openFAQ, setOpenFAQ] = useState(null)
    const handleClick = (i) => setOpenFAQ(openFAQ === i ? null : i)
    const faqs = data.main.find((m) => m.head === 'Frequently Asked Questions')?.sub ?? []

    return (
        <div>
            {faqs.map((item, i) => (
                <div key={i} onClick={() => handleClick(i)} className={`flex flex-col py-2.5 cursor-pointer ${i === faqs.length - 1 ? '' : 'border-b border-border-10'}`}>
                    <div className='flex items-center justify-between'>
                        <h1 className='text- tracking-tight'>{item.question}</h1>
                        <i className={`ph transition-transform flex text-sm items-center justify-center p-1.5 rounded-full bg-muted-bg duration-300 ease-in-out ${openFAQ === i ? 'ph-minus rotate-180' : 'ph-plus rotate-0'}`}></i>
                    </div>

                    <div className={`grid transition-all duration-300 ease-in-out ${openFAQ === i ? 'grid-rows-[1fr] opacity-100 mt-3' : 'grid-rows-[0fr] opacity-0 mt-0'}`}>
                        <div className='overflow-hidden'>
                            <p className='text-sm leading-5 text-text/70 w-2xl'>{item.answer}</p>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    )
}

function Rounds({ data }) {
    const rounds = data.main.find((m) => m.head === 'Rounds & Stages')?.sub ?? []

    return (
        <div className='flex flex-col gap-8'>
            {rounds.map((item, i) => (
                <div key={i} className='flex items-center gap-8'>

                    <div className='relative flex items-start justify-center'>
                        <div className='bg-muted-bg border border-border-10 w-11 h- rounded-xl flex flex-col p-0.5 items-center justify-between gap-0.5 relative z-9'>
                            <div style={{ background: data.theme }} className='w-full h-5 flex items-center justify-center rounded-lg'>
                                <h1 className='font-bold text-bg text-sm'>{item.startDate?.split(' ')[0]}</h1>
                            </div>
                            <h1 className='text-xs leading-3'>{item.startDate?.split(' ')[1]}</h1>

                        </div>
                        <div className={`w-px h-50 border-dashed border-border-20 absolute top-0 ${i === rounds.length - 1 ? '' : 'border-l'}`}></div>
                    </div>

                    <div className='flex flex-col flex-1 gap-1.5'>

                        <div className='flex items-center gap-2 text-sm tracking-tight px-2'>
                            <p>{item.startDate}</p>
                            <i className='ph ph-arrow-right'></i>
                            <p className='text-text/70'>{item.endDate}</p>
                        </div>

                        <div className='flex flex-col py-4 cursor-pointer border border-border-10/50 p-4 rounded-2xl bg-muted-bg'>
                            <h1 className='font-bold mb-2'>{item.title}</h1>
                            <p className='text-text/70 text-sm'>{item.sub}</p>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    )
}

function Details({ data }) {
    const [open, setOpen] = useState(false)
    const [overflowing, setOverflowing] = useState(false)
    const ref = useRef(null)
    const item = data.main.find((n) => n.code === 'Details')

    useLayoutEffect(() => {
        if (ref.current) setOverflowing(ref.current.scrollHeight > 380)
    }, [item?.sub])

    if (!item || !item.sub) return null

    return (
        <div>
            <div
                ref={ref}
                className="details-content"
                style={{ maxHeight: open ? 'none' : '380px', overflow: 'hidden' }}
                dangerouslySetInnerHTML={{ __html: item.sub }}
            />
            {overflowing && (
                <button onClick={() => setOpen((o) => !o)} className="flex items-center gap-2 text-accent text-sm w-full justify-center">
                    <span>{open ? 'Read Less' : 'Read More'}</span>
                    <i className={`ph ph-caret-${open ? 'up' : 'down'}`}></i>
                </button>
            )}
        </div>
    )
}

function Organiser({ data }) {
    const item = data.main.find((n) => n.code === 'Contact')
    return (
        <div className='w-full grid grid-cols-2 gap-2'>
            {item.sub.map((item, i) => (
                <div className='flex items-center gap-3 bg-muted-bg p-2 rounded-2xl border border-border-10/50 h-16'>
                    <div className='borde bg-accent aspect-square h-12 rounded-xl border border-border-10 flex items-center justify-center'>
                        <h1 className='text-bg font-bold text-lg'>{item.name?.split(' ').map(word => word[0]).join('')}</h1>
                    </div>


                    <div key={i} className='text-xs'>
                        <p className='font-medium text-sm'>{item.name}</p>
                        <p className='text-muted-text'>{item.email}</p>
                        <p className='text-muted-text'>{item.phoneNo}</p>
                    </div>
                </div>
            ))}
        </div>
    )
}

function Prizes({ data }) {
    return (
        <div className='flex-col gap-2 gap-y-3 grid grid-cols-'>
            {data.main.find((m) => m.head === 'Rewards and Prizes')?.sub.map((item, i) => (
                <div className='rounded-3xl border border-border-10 p-4 bg-muted-bg flex items-center'>
                    <img src="/gold-medal.avif" className='w-16 mr-4' />
                    <div className='flex-1'>
                        <p className='font-bold text-lg mb-1'>{item.title}</p>
                        {item.description && <p className='text-muted-text text-sm leading-4 w-xs'>{item.description}</p>}
                    </div>
                    
                    <p className='text-4xl font-bold tracking-tight text-accent'>{item.prize}</p>
                </div>
            ))}
        </div>
    )
}

/* ---------------- Section content (by heading) ---------------- */
function Section({ item, data }) {
    switch (item.head) {

        case 'Rounds & Stages':
            return <Rounds data={data} />

        case 'Details':
            return <Details data={data} />

        case 'Dates & Deadlines':
            return (
                <div className='w-full grid grid-cols-2 gap-2'>
                    {item.sub.map((item, i) => (
                        <div className='flex items-center gap-3 bg-muted-bg p-2 rounded-2xl border border-border-10/50 h-16'>
                            <div className='bg-bg aspect-square h-full rounded-xl flex flex-col p-1 items-center justify-center border border-border-10'>
                                <div className='w-full h-1/2 bg-accent flex items-center justify-center rounded-xl'>
                                    <h1 className='font-bold text-bg text-sm'>{item.date?.split(' ')[0]}</h1>
                                </div>
                                <h1 className='text-sm'>{item.date?.split(' ')[1]}</h1>
                            </div>

                            <div key={i} className='text-xs flex flex-col gap-0.5'>
                                <p className='text-sm'>{item.date}</p>
                                <p className='text-muted-text'>{item.title}</p>
                            </div>
                        </div>
                    ))}
                </div>
            )

        case 'Sponsors':
            return (
                <div className='w-full grid grid-cols-6 gap-2'>
                    {item.sub.map((item, i) => (
                        <div className='border cursor-pointer w-full aspect-square rounded-2xl border-border-10 overflow-clip bg-white p-2 hover:scale'>
                            <img src={`/sponsors/${item.img}`} className='w-full h-full object-contain rounded-xl' />
                        </div>
                    ))}
                </div>
            )

        case 'Rewards and Prizes':
            return <Prizes data={data} />

        case 'Contact the Organisers':
            return <Organiser data={data} />

        case 'Frequently Asked Questions':
            return <FAQs data={data} />

        default:
            return typeof item.sub === 'string' && item.sub ? <div className='text-sm text-text/70'>{item.sub}</div> : null
    }
}

export default function DetailPage({ event }) {
    const data = event.data
    const [favorites, setFavorites] = useSaved('squareone.favorites', [])
    const favorite = favorites.includes(event.id)
    const [notice, setNotice] = useState('')
    async function share() {
        try { await navigator.clipboard.writeText(window.location.href); setNotice('Event link copied') }
        catch { setNotice(window.location.href) }
    }
    const detail = [
        { icon: 'ph-map-pin', head: 'Location', subHead: data.location },
        { icon: 'ph-users-four', head: 'Team Size', subHead: data.members },
        { icon: 'ph-broadcast', head: 'Mode', subHead: data.mode },
    ]
    const topRef = useRef(null)
    const [active, setActive] = useState('Home')
    const url = encodeURIComponent(window.location.href)
    const social = [
        ['envelope-simple', 'Email event', 'mailto:?subject=' + encodeURIComponent(data.title) + '&body=' + url],
        ['x-logo', 'Share on X', 'https://twitter.com/intent/tweet?url=' + url],
        ['facebook-logo', 'Share on Facebook', 'https://www.facebook.com/sharer/sharer.php?u=' + url],
        ['linkedin-logo', 'Share on LinkedIn', 'https://www.linkedin.com/sharing/share-offsite/?url=' + url],
    ]

    const goTo = (label) => {
        setActive(label)
        if (label === 'Home') {
            topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
            return
        }
        const head = label === 'FAQs' ? 'Frequently Asked Questions' : label
        document.getElementById(slug(head))?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }

    const schedule = data.main.find(section => section.code === 'Dates & Deadlines')?.sub || []
    const sideData = [
        { title: 'Location', data: data.location },
        { title: 'Mode', data: data.mode },
    ]

    return (
        <div className="w-full flex flex-col items-center ">

            {/* SECTIONS BAR */}
            <div className='border-b w-full border-border-10/50 flex items-center justify-center p-2 fixed top-14 z-99 left-1/2 -translate-x-1/2 backdrop-blur-xl bg-muted-bg h-10'>
                <div onClick={() => goTo('Home')} className='relative group cursor-pointer hover:bg-muted-bg transition-all ease-in-out duration-200 p-1.5 px-3 rounded-xl'>
                    <i style={active ? { color: data.theme } : undefined} className={`ph ph-house relative text-xl transition-colors ${active === 'Home' ? 'text-accent' : 'text-muted-text'}`}></i>
                    <div style={{ background: data.theme }} className={`w-full h-0.5 rounded-full bg-accent absolute left-0 -bottom-0.5 origin-center transition-transform duration-300 ${active === 'Home' ? 'scale-x-100' : 'scale-x-0'}`}></div>
                </div>

                {data.main.map((item) => {
                    const isActive = active === item.head
                    return (
                        <div key={item.code} onClick={() => goTo(item.head)} className='relative group cursor-pointer hover:bg-muted-bg transition-all ease-in-out duration-200 p-2 px-3 rounded-xl'>
                            <h1 style={isActive ? { color: data.theme } : undefined} className={`relative cursor-pointer tracking-wide transition-colors text-sm ${isActive ? '' : 'text-muted-text'}`}>{item.code}</h1>
                            <div style={{ background: data.theme }} className={`w-full h-0.5 rounded-full absolute left-0 -bottom-0.5 origin-center transition-transform duration-300 ${isActive ? 'scale-x-100' : 'scale-x-0'}`}></div>
                        </div>
                    )
                })}
            </div>

            <div ref={topRef} className="w-full max-w-7xl borde mt-6 border-border-10 bg-whit p- flex flex-col scroll-mt-70">

                {/* BANNER */}
                <div className='w-full h-100 rounded-2xl relative mb-30'>
                    <img src={data.bannerImg} alt={data.title} className="w-full rounded-2xl h-full object-cover" />

                    <div className=' absolute -bottom-28 left-0 px-10 flex items-end gap-4 w-full'>
                        <div className='w-38 aspect-square rounded-3xl overflow-clip border-8 border-bg ' >
                            <img src={data.logoImg || data.bannerImg} alt={data.college} className="w-full aspect-square object-cover" />
                        </div>

                        <div className='flex-1 flex items-start justify-between'>
                            <div className='flex flex-col gap-3 mb-1'>
                                <div>
                                    <h1 className='text-4xl font-bold tracking-tighter'>{data.title}</h1>
                                    <p className='text-sm text-muted-text px-2'>{data.college}</p>
                                </div>

                                <div className='flex w-full gap-4'>
                                    {detail.map((item, i) => (
                                        <div key={i} className='flex items-center gap-2 border bg-muted-bg border-border-10/50 p-1.5 px-2.5 rounded-lg'>
                                            <i className={`ph ${item.icon} text-md`}></i>
                                            <p className='text-xs text-muted-text'>{item.subHead}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* CALENDAR / LIKE / SHARE */}
                            <div className='flex items-center justify-end gap-2 pr-4 text-xl mt-2'>
                                <button onClick={() => goTo('Dates & Deadlines')} aria-label="Event dates" className='border border-border-10 bg-muted-bg p-2 rounded-xl ph ph-calendar-blank text-muted-text cursor-pointer hover:text-blue-600 transition-all ease-in-out duration-200' />
                                <button onClick={() => setFavorites(favorite ? favorites.filter(id => id !== event.id) : [...favorites, event.id])} aria-label="Favorite event" aria-pressed={favorite} className='border border-border-10 bg-muted-bg p-2 rounded-xl ph ph-heart-straight text-muted-text cursor-pointer hover:text-blue-600 transition-all ease-in-out duration-200' />
                                <button onClick={share} aria-label="Copy event link" className='border border-border-10 bg-muted-bg p-2 rounded-xl ph ph-share-fat text-muted-text cursor-pointer hover:text-blue-600 transition-all ease-in-out duration-200' />
                            </div>
                        </div>
                    </div>

                    <div className=' absolute top-1.5 left-2 flex items-center gap-2'>
                        {data.tags.map((item, i) => (
                            <div key={i} className='rounded-full bg-bg backdrop-blur-xs border border-border-10 p-0.5 px-2.5'>
                                <h1 className='text-xs'>{item}</h1>
                            </div>
                        ))}
                    </div>
                </div>

                {/* CONTENT + SIDEBAR */}
                <div className='flex justify-between gap-10 relative'>
                    <div className='w-4xl bg-whit rounded-3xl'>
                        {data.main.map((item, i) => (
                            <div key={i} id={slug(item.head)} className={`scroll-mt-24 flex flex-col gap-4 py-8 px-6 ${i === data.main.length - 1 ? '' : 'border-b border-border-10'}`}>
                                <div className='flex items-center py-2'>
                                    <div style={{ background: data.theme }} className='rounded-r-full w-1 h-8 absolute left-0'></div>
                                    <h1 className='font-bold tracking-wide text-2xl'>{item.head}</h1>
                                </div>

                                <Section data={data} item={item} />
                            </div>
                        ))}
                    </div>

                    <div className='flex- w-sm'>
                        <div className='h-auto sticky top-40 flex flex-col gap-4'>
                            <div className='flex justify-center gap-2'>
                                {social.map(([item, label, href]) => (
                                    <a key={item} href={href} aria-label={label} target='_blank' rel='noreferrer' className='border border-border-10 bg-muted-bg rounded-xl aspect-square flex items-center justify-center w-10 p-1'>
                                        <i className={`ph ph-${item} text-2xl cursor-pointer`}></i>
                                    </a>
                                ))}
                            </div>

                            {notice && <p role="status">{notice}</p>}
                            {event.form?.attachment && <a className="text-accent" download={event.form.attachmentName} href={event.form.attachment}>{event.form.attachmentName}</a>}
                            <div className='border border-border-10 bg-muted-bg h-auto rounded-b-4xl rounded-t-3xl flex flex-col gap-4 p-2'>
                                <div className='flex flex-col gap-4'>



                                    <div className='flex flex-col gap-2 px-2'>
                                        {schedule.map((entry, i) => <div key={i}><h2 className='font-bold'>{entry.title}</h2><p className='text-sm text-muted-text'>{entry.date}</p></div>)}
                                        {sideData.map((item) => (
                                            <div className='flex flex-col jus text-sm'>
                                                <h1 className='font-bold text- text-xl'>{item.title}</h1>
                                                <p className='text-muted-text text-sm'>{item.data}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>


                                <Link to={'/register/' + event.id} className='w-full rounded-full bg-bg border border-border-10 text-bg flex items-center justify-center p-3 cursor-pointer'>
                                    <h1 className="text-2xl font-dot font-bold bg-linear-to-tr from-text via-accent to-text bg-clip-text text-transparent">Register</h1>
                                </Link>

                            </div>



                        </div>
                    </div>
                </div>

            </div>

            <p className='py-4 text-xs text-muted-text'>Listed by {data.college}</p>
        </div>
    )
}
