import { Link } from 'react-router-dom'

export default function ButtonLink({ to, children }) { return <Link className="action" to={to}>{children}</Link> }
