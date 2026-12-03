import Title from '../components/Title'
import ButtonLink from '../components/ButtonLink'

export default function ManageHackathon({ event, list, people, save }) {
    const confirmed = list.filter(group => group.confirmed).reduce((total, group) => total + group.members.length, 0)
    return <>
        <Title>Manage hackathon</Title>
        <div className="line">
            <h2 className="text-3xl font-bold">{event.data.title}</h2>
            <p className="my-4">{confirmed} / {event.capacity} seats confirmed</p>
            <ButtonLink to={'/edit/' + event.id}>Edit event</ButtonLink>
            {event.registrationPaused && <button className="ml-3 text-accent" onClick={() => save({ ...event, registrationPaused: false })}>Resume registration</button>}
        </div>
        <h2 className="my-5 text-2xl font-bold">Registrations</h2>
        {list.length ? list.map(group => <div className="line mb-3" key={group.id}>
            <strong>{group.name}</strong>
            <p>{group.confirmed ? 'Confirmed' : 'Forming team'} · {group.members.map(id => people.find(person => person.id === id)?.name || id).join(', ')}</p>
        </div>) : <p>No registrations yet. <ButtonLink to={'/event/' + event.id}>View public event page</ButtonLink></p>}
    </>
}
