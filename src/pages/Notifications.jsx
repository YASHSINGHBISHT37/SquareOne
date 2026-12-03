import { Link } from 'react-router-dom'
import Title from '../components/Title'

export default function Notifications({ mine, events }) {
    return <><Title>Notifications</Title><section className="line">{mine.length ? <ul className="divide-y divide-border-10">{mine.map(group => <li key={group.id}><Link className="block py-3 text-accent" to={'/register/' + group.event}>{events.find(event => event.id === group.event)?.data.title} · {group.confirmed ? 'Registration confirmed' : 'Team forming'}</Link></li>)}</ul> : <p>No notifications yet. Register for a hackathon to see team and seat confirmations here. <Link className="text-accent underline" to="/discover">Browse hackathons</Link></p>}</section></>
}
