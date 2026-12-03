import { useState } from 'react'
import { ArrowLeft, CalendarDays, Check, MapPin, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import ButtonLink from '../components/ButtonLink'

export default function Register({ event, user, groups, save }) {
    const [mode, setMode] = useState('Create team'), [error, setError] = useState('')
    const mine = groups.find(g => g.members.includes(user.id)), used = groups.filter(g => g.confirmed).reduce((n, g) => n + g.members.length, 0)
    const available = Math.max(0, event.capacity - used)
    function submit(e) {
        e.preventDefault(); if (event.registrationPaused) { setError('Registration is paused.'); return }
        const f = new FormData(e.target), join = event.max > 1 && mode === 'Join team'
        const previous = join ? groups.find(g => g.code === String(f.get('code')).trim().toUpperCase()) : null
        if (join && !previous) { setError('Team code not found for this hackathon. Check the code and try again.'); return }
        if (join && previous.members.includes(user.id)) { setError('You are already part of this team.'); return }
        const members = [...(previous?.members || []), user.id]
        if (members.length > event.max) { setError('This team is full.'); return }
        const confirmed = members.length >= event.min, needed = previous?.confirmed ? 1 : members.length
        if (used >= event.capacity || (confirmed && used + needed > event.capacity)) { setError('There are not enough participant seats available.'); return }
        const group = { id: previous?.id || crypto.randomUUID(), event: event.id, name: previous?.name || f.get('name') || user.name, code: previous?.code || crypto.randomUUID().slice(0, 8).toUpperCase(), members, confirmed }
        save(group); setError('')
    }
    return <div className="mx-auto max-w-6xl pb-12">
        <Link to={'/event/' + event.id} className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-muted-text transition hover:text-accent"><ArrowLeft size={16} /> Back to event</Link>
        <div className="mb-8"><p className="mb-2 text-sm font-bold tracking-[.18em] text-accent uppercase">Save your spot</p><h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Hackathon registration</h1><p className="mt-3 max-w-2xl text-lg text-muted-text">Join the challenge solo or bring a team. Your registration details are shown below.</p></div>
        <div className="grid items-start gap-6 lg:grid-cols-[.85fr_1.15fr]">
            <aside className="overflow-hidden rounded-3xl border border-border-10 bg-surface">
                <div className="relative"><img src={event.data.bannerImg} className="h-56 w-full object-cover" alt={event.data.title + ' event banner'} /><span className="absolute bottom-4 left-4 rounded-full bg-black/65 px-3 py-1 text-sm font-semibold text-white">{event.data.type || 'Hackathon'}</span></div>
                <div className="p-6"><p className="text-sm font-semibold text-accent">Hosted by</p><h2 className="mt-1 text-xl font-bold">{event.data.college}</h2><div className="mt-5 grid gap-3 text-sm text-muted-text"><p className="flex items-center gap-2"><MapPin size={17} className="shrink-0 text-accent" />{event.data.location}</p><p className="flex items-center gap-2"><Users size={17} className="shrink-0 text-accent" />{event.data.members} per entry</p><p className="flex items-center gap-2"><CalendarDays size={17} className="shrink-0 text-accent" />{event.data.mode || 'Online'}</p></div><div className="mt-6 rounded-xl bg-muted-bg p-4"><p className="text-sm text-muted-text">Participant spots remaining</p><p className="mt-1 text-2xl font-bold">{available}<span className="ml-1 text-sm font-normal text-muted-text">of {event.capacity}</span></p><div className="mt-3 h-2 overflow-hidden rounded-full bg-border-10"><div className="h-full rounded-full bg-accent" style={{ width: `${Math.min(100, used / Math.max(1, event.capacity) * 100)}%` }} /></div></div></div>
            </aside>
            <section className="rounded-3xl border border-border-10 bg-surface p-6 sm:p-8">
                <h2 className="text-2xl font-bold">{event.data.title}</h2><p className="mt-2 text-muted-text">{event.min === event.max ? `Register as an individual` : `Teams of ${event.min}–${event.max} participants`}</p>
                {mine ? <div className="mt-7 rounded-2xl border border-emerald-600/20 bg-emerald-50 p-5 dark:bg-emerald-950/20"><div className="flex items-center gap-3"><span className="flex size-10 items-center justify-center rounded-full bg-emerald-600 text-white"><Check size={20} /></span><div><h3 className="font-bold">{mine.confirmed ? 'You’re registered!' : 'Your team is forming'}</h3><p className="text-sm text-muted-text">Team: {mine.name}</p></div></div>{event.max > 1 && <div className="mt-5 rounded-xl bg-surface p-4"><p className="text-sm text-muted-text">Share this team code with your teammates</p><p className="mt-1 font-mono text-2xl font-bold tracking-[.15em]">{mine.code}</p><p className="mt-1 text-sm text-muted-text">{mine.members.length} of {event.max} members</p></div>}<div className="mt-5"><ButtonLink to="/dashboard">Go to dashboard</ButtonLink></div></div>
                    : event.registrationPaused ? <div className="mt-7 rounded-2xl bg-muted-bg p-5"><h3 className="font-bold">Registration is paused</h3><p className="mt-1 text-sm text-muted-text">Check back later for updates from the organizer.</p></div>
                        : <form onSubmit={submit} className="mt-7 grid gap-5">
                            <div className="rounded-xl bg-muted-bg p-4"><p className="text-sm font-semibold">Signed in as</p><p className="mt-1 text-sm text-muted-text">{user.name}</p></div>
                            {event.max > 1 && <><fieldset><legend className="mb-2 text-sm font-semibold">How would you like to register?</legend><div className="grid grid-cols-2 gap-2 rounded-xl bg-muted-bg p-1"><button type="button" onClick={() => { setMode('Create team'); setError('') }} className={'rounded-lg px-3 py-2.5 text-sm font-semibold transition ' + (mode === 'Create team' ? 'bg-surface text-text shadow-sm' : 'text-muted-text')}>Create a team</button><button type="button" onClick={() => { setMode('Join team'); setError('') }} className={'rounded-lg px-3 py-2.5 text-sm font-semibold transition ' + (mode === 'Join team' ? 'bg-surface text-text shadow-sm' : 'text-muted-text')}>Join a team</button></div></fieldset>
                                {mode === 'Join team' ? <label className="grid gap-2 text-sm font-semibold">Team code<input key="code" className="field" required name="code" autoCapitalize="characters" placeholder="For example, A1B2C3D4" /><span className="font-normal text-muted-text">Ask your team organizer for their registration code.</span></label> : <label className="grid gap-2 text-sm font-semibold">Team name<input key="name" className="field" required name="name" maxLength={60} placeholder="Give your team a name" /></label>}</>}
                            {error && <p role="alert" className="rounded-xl border border-warn/20 bg-warn/5 p-3 text-sm font-medium text-warn">{error}</p>}
                            <button className="action w-full justify-center">{event.max === 1 ? 'Confirm my registration' : mode === 'Join team' ? 'Join this team' : 'Create team & register'}</button><p className="text-center text-xs text-muted-text">By registering, you agree to follow the event rules set by the organizer.</p>
                        </form>}
            </section>
        </div>
    </div>
}
