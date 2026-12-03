import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Bell, Layers2, CircleUserRound, Menu, X } from 'lucide-react'
import Home from '../pages/Home'
import Discover from '../pages/Discover'
import About from '../pages/About'
import Builders from '../pages/Builders'
import Notifications from '../pages/Notifications'
import { wrap } from '../layout'

const links = [['Home', '/'], ['Discover', '/discover'], ['Hackathon', '/host'], ['About', '/about'], ['Builders', '/builders']]

export default function Nav({ user }) {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])
  const items = links.map(([name, path]) => (
    <NavLink end key={path} to={path} onClick={() => setOpen(false)} className={({ isActive }) => 'rounded-lg px-3 py-2 text-sm font-semibold transition-colors ' + (isActive ? 'bg-accent-soft text-accent' : 'text-muted-text hover:bg-muted-bg hover:text-text')}>{name}</NavLink>
  ))
  return <header className="fixed inset-x-0 top-0 z-40 border-b border-border-10 bg-surface/95 backdrop-blur">
    {open && <div className="grid border-t border-border-10 bg-surface px-4 py-3 md:hidden">{items}</div>}
  </header>
}
