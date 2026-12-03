import { useEffect } from 'react'
import { Routes, Route, useParams, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Discover from './pages/Discover'
import About from './pages/About'
import Builders from './pages/Builders'
import Profile from './pages/Profile'
import Notifications from './pages/Notifications'
import Dashboard from './pages/Dashboard'
import ManageHackathon from './pages/ManageHackathon'
import Details from './pages/DetailPage'
import Register from './pages/Register'
import Title from './components/Title'
import ButtonLink from './components/ButtonLink'
import Footer from './navigation/Footer'
import N from './navigation/N'
import useSaved from './hooks/useSaved'
import { wrap } from './layout'
import { events as initial, extraEvents, organizerEvents, builders } from './data'
import Create from './pages/Create'

export default function App() {
    const [storedEvents, setEvents] = useSaved('buildroom.events.v1', initial), [session] = useSaved('buildroom.session', null), [groups, setGroups] = useSaved('buildroom.groups', []), [accounts] = useSaved('buildroom.accounts', [])
    const events = [...storedEvents, ...[...extraEvents, ...organizerEvents].filter(sample => !storedEvents.some(event => event.id === sample.id))]
    const loc = useLocation(); useEffect(() => { window.scrollTo(0, 0) }, [loc.pathname])
    const user = session || { id: 'local-builder', name: 'My profile', skills: 'Student builder', stats: [0, 0, 0] }
    const people = [...builders, ...accounts], hosted = events.filter(e => e.owner === user?.id), mine = groups.filter(g => g.members.includes(user?.id))
    function EventRoute({ kind }) {
        const { id } = useParams(), event = events.find(e => e.id === id); if (!event) return <Title>Hackathon unavailable</Title>
        const list = groups.filter(g => g.event === id)
        if (kind === 'details') return <Details event={event} />
        if (kind === 'register') return <Register event={event} user={user} groups={list} save={g => setGroups([...groups.filter(old => old.id !== g.id), g])} />
        if (user?.id !== event.owner) return <Title>Host access required</Title>
        if (kind === 'edit') return <Create event={event} user={user} save={saveEvent} />
        return <ManageHackathon event={event} list={list} people={[user, ...people]} save={saveEvent} />
    }
    function saveEvent(event) { setEvents([event, ...events.filter(e => e.id !== event.id)]) }

    return <>
        <main className={wrap + ' min-h-screen pt-18'}>
            <N user={user} />
            <Routes>
                <Route path="/" element={<Home events={events} people={people} />} />
                <Route path="/discover" element={<Discover events={events} />} />
                <Route path="/about" element={<About />} />
                <Route path="/builders" element={<Builders people={people} />} />
                <Route path="/profile/:id" element={<Profile user={user} people={people} />} />
                <Route path="/notifications" element={<Notifications mine={mine} events={events} />} />
                <Route path="/host" element={<Create user={user} save={saveEvent} />} />{['event', 'edit', 'register', 'manage'].map(path =>
                    <Route key={path} path={'/' + path + '/:id'} element={<EventRoute kind={path === 'event' ? 'details' : path} />} />)}

                <Route path="/dashboard" element={<Dashboard hosted={hosted} groups={groups} />} />
                <Route path="*" element={<ButtonLink to="/">Back to home</ButtonLink>} /></Routes></main>
        <Footer /></>
}

