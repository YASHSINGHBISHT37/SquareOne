import React from 'react'
import { Link } from "react-router-dom"

export default function Footer() {
    const footerLinks = [
        {
            header: "Navigation",
            links: [
                { name: "Home", href: "/" },
                { name: "Discover events", href: "/discover" },
                { name: "Builders", href: "/builders" },
                { name: "My dashboard", href: "/dashboard" },
            ],
        },
        {
            header: "Support",
            links: [
                { name: "Contact", href: "mailto:yashbisht0007@gmail.com" },
                { name: "About Us", href: "/About" },
                { name: "Privacy Policy" },
                { name: "Terms of Service" },
            ],
        },
        {
            header: "Connect",
            links: [
                { name: "Email", href: "mailto:yashbisht0007@gmail.com" },
                { name: "Github", href: "https://github.com/YASHSINGHBISHT37" },
                { name: "Linkedin", href: "https://linkedin.com/in/yashsinghbisht" },
                { name: "Instagram" },
            ],
        },
    ]
    return (
        <div className='w-full flex rounded-t-4xl bg-muted-bg flex-col items-center justify-center border-t border-border-10 mt-4'>
            <div className='w-7xl flex flex-col gap-30 pt-20 pb-4'>

                <div className="flex justify-end w-full gap-30 text-right">
                    <div className="flex gap-20">
                        {footerLinks.map((item, i) => (
                            <div key={i} className="flex flex-col gap-3">
                                <h1 className="font-bold text-xl">{item.header}</h1>
                                <div className="flex flex-col text-text/70">
                                    {item.links.map((link, j) => (
                                        link.href ? <Link key={j} to={link.href} className="cursor-pointer text-lg pointer-events-auto leading-5.5">{link.name}</Link> : <span key={j} className="text-lg leading-5.5">{link.name}</span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex">
                    <h1 className="text-[30vh] font-dot tracking-tight leading-60 font-bold bg-linear-to-tr from-text via-accent to-text bg-clip-text text-transparent">SquareOne</h1>
                    <span className="text-5xl text-accent">®</span>
                </div>
            </div>

            <div className='border-t border-border-10 h-14 w-full flex items-center justify-center'>
                <div className='w-7xl flex items-center justify-between h-full text-right text-text/70 text-sm'>
                    <div className='flex items-center gap-5'>
                        <p>Cookie Policy</p>
                        <p>Terms</p>
                        <p className=''>Privacy Policy</p>
                    </div>
                    <p>©2026 SquareOne All rights Reserved.</p>
                </div>
            </div>
        </div>
    )
}
