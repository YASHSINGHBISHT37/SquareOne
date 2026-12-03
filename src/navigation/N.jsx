import { useState, useEffect } from 'react';
import { Link } from "react-router-dom";
const navOpts = [
    { label: 'Home', to: '/' },
    // { label: 'Create', to: '/create' },
    { label: 'Discover', to: '/discover' },
    { label: 'Builders', to: '/builders' },
    { label: 'Dashboard', to: '/dashboard' },
    { label: 'About', to: '/about' },
]

export default function N({ user }) {

    function readProfile() {
        try { return JSON.parse(localStorage.getItem('squareone.profile.' + user.id)) || {} } catch { return {} }
    }
    const [profile, setProfile] = useState(readProfile)
    useEffect(() => {
        const refresh = () => setProfile(readProfile())
        window.addEventListener('squareone-profile', refresh)
        return () => window.removeEventListener('squareone-profile', refresh)
    }, [user.id])
    return (
        <div className='w-full fixed top-0 left-0 z-999999 flex flex-col items-center border-b border-border-10 h-14 justify-center bg-[#F7F8F9 bg-bg backdrop-blur-sm'>

            <div className='w-full max-w-7xl items-center flex justify-between p-3 relative z-3 h-full'>
                <div className="flex w-60">
                    <h1 className="text-3xl font-dot tracking-tight font-bold bg-linear-to-tr from-text via-accent to-text bg-clip-text text-transparent">SquareOne</h1>
                    <span className="text-lg text-accent">®</span>
                </div>

                <div className="flex items-center gap-3">
                    {navOpts.map((item) => (
                        <Link key={item.label} to={item.to} className="text-sm cursor-pointer transition-colors text-muted-text hover:text-text">
                            {item.label}
                        </Link>
                    ))}
                    <Link to="/host" className="flex items-center gap-1 rounded-full bg-accent px-3 py-1.5 text-sm text-bg transition hover:opacity-90">
                        <i className="ph ph-plus" aria-hidden="true"></i>
                        Create
                    </Link>
                </div>

                <div className='flex items-center gap-6 relative justify-end w-60'>
                    <Link aria-label="Notifications" to="/notifications"><i className="ph ph-bell text-muted-text text-xl"></i></Link>

                    <Link to={'/profile/' + user.id} className='flex items-center justify-end gap-3 shrink-0'>
                        <div className='w-9 h-9 border border-border-20 rounded-full overflow-clip cursor-pointer'>
                            <img src="/profile/profile.jpg" className='w-full h-full object-cover' />
                        </div>

                        <div className='flex items- flex-col gap- text-left cursor-pointer'>
                            <div className='flex items-center gap-2'>
                                <h1 className='font-bold text-lg tracking'>{profile.username || 'thunderbeast37'}</h1>
                                <i className='ph ph-caret-down pb-1 text-sm'></i>
                            </div>
                            <p className='text-muted-text text-xs leading-2'>{profile.email || 'Yashbisht0007@gmail.com'}</p>
                        </div>

                    </Link>
                </div>

            </div>
        </div>
    )
}
