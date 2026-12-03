import { ArrowRight, Compass, Lightbulb, Trophy, Users } from 'lucide-react'
import ButtonLink from '../components/ButtonLink'

const pillars = [
    { icon: Compass, title: 'Find your next challenge', text: 'Explore student hackathons by format, topic, and team size.' },
    { icon: Users, title: 'Build with your people', text: 'Meet thoughtful collaborators and bring different skills to one idea.' },
    { icon: Trophy, title: 'Make work you can show', text: 'Turn a weekend of curiosity into a prototype, a story, and real momentum.' },
]

export default function About() {
    return <div className="pb-10">
        <section className="relative isolate overflow-hidden rounded-[2rem] border border-border-10 bg-[#101522] text-white">
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_20%,rgba(88,119,255,.42),transparent_45%),radial-gradient(ellipse_at_15%_90%,rgba(30,190,159,.22),transparent_40%)]" />
            <div className="grid items-center gap-8 px-6 py-12 sm:px-10 sm:py-16 lg:grid-cols-[1.1fr_.9fr] lg:px-16">
                <div>
                    <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-sm text-white/80"><Lightbulb size={16} /> Built for curious student makers</p>
                    <h1 className="max-w-2xl text-4xl leading-tight font-bold tracking-tight sm:text-6xl">Big ideas start with <span className="text-[#9eb4ff]">one build.</span></h1>
                    <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/70">SquareOne brings student builders and hackathons together, so it’s easier to find a challenge, meet a team, and turn an idea into something real.</p>
                    <div className="mt-8 flex flex-wrap gap-3"><ButtonLink to="/discover">Explore hackathons <ArrowRight className="ml-2 inline" size={17} /></ButtonLink><a href="#how-it-works" className="rounded-lg border border-white/25 px-5 py-3 font-semibold text-white transition hover:bg-white/10">How it works</a></div>
                </div>
                <div className="grid grid-cols-2 gap-3 sm:gap-4" aria-label="What you can do on SquareOne">
                    <div className="rounded-2xl border border-white/15 bg-white/10 p-5 sm:p-7"><Compass className="mb-8 text-[#a9bcff]" size={25} /><p className="text-2xl font-bold">Discover</p><p className="mt-1 text-sm text-white/65">Find a challenge worth solving.</p></div>
                    <div className="mt-8 rounded-2xl border border-white/15 bg-white/10 p-5 sm:p-7"><Users className="mb-8 text-[#a9bcff]" size={25} /><p className="text-2xl font-bold">Connect</p><p className="mt-1 text-sm text-white/65">Bring your strengths together.</p></div>
                    <div className="rounded-2xl border border-white/15 bg-white/10 p-5 sm:p-7"><Lightbulb className="mb-8 text-[#a9bcff]" size={25} /><p className="text-2xl font-bold">Create</p><p className="mt-1 text-sm text-white/65">Learn by making something new.</p></div>
                    <div className="mt-8 rounded-2xl border border-white/15 bg-white/10 p-5 sm:p-7"><Trophy className="mb-8 text-[#a9bcff]" size={25} /><p className="text-2xl font-bold">Grow</p><p className="mt-1 text-sm text-white/65">Share your work with the world.</p></div>
                </div>
            </div>
        </section>

        <section className="py-14 sm:py-20" id="how-it-works">
            <div className="mb-8 max-w-2xl"><p className="mb-2 text-sm font-bold tracking-[.18em] text-accent uppercase">A better way to get building</p><h2 className="text-3xl font-bold sm:text-4xl">From “what if?” to “we made this.”</h2><p className="mt-3 text-lg text-muted-text">A friendly home base for the people who like to learn by doing.</p></div>
            <div className="grid gap-4 md:grid-cols-3">{pillars.map(({ icon: Icon, title, text }, i) => <article key={title} className="rounded-2xl border border-border-10 bg-surface p-6 sm:p-7"><div className="mb-6 flex size-11 items-center justify-center rounded-xl bg-accent-soft text-accent"><Icon size={22} /></div><p className="mb-2 text-sm font-semibold text-muted-text">0{i + 1}</p><h3 className="text-xl font-bold">{title}</h3><p className="mt-2 leading-relaxed text-muted-text">{text}</p></article>)}</div>
        </section>
        <section className="flex flex-col items-start justify-between gap-5 rounded-3xl bg-accent-soft p-7 sm:flex-row sm:items-center sm:p-10"><div><h2 className="text-2xl font-bold sm:text-3xl">Your next idea needs a place to start.</h2><p className="mt-2 text-muted-text">Find a hackathon or meet the builders around you.</p></div><div className="flex flex-wrap gap-3"><ButtonLink to="/discover">Browse events</ButtonLink><ButtonLink to="/builders">Meet builders</ButtonLink></div></section>
    </div>
}
