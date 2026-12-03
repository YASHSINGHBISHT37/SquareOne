import { useParams } from 'react-router-dom'
import Title from '../components/Title'
import Pp from '../navigation/Pp'

export default function Profile({ user, people }) {
    const { id } = useParams()
    const editable = id === user.id
    const person = editable ? user : people.find(builder => builder.id === id)
    return person ? <Pp key={id} user={person} editable={editable} /> : <Title>Profile unavailable</Title>
}
