import React, { useState } from 'react'
import { useLayoutEffect } from 'react'
// import { profile } from '../data'
import { useRef } from 'react'
import { Link, useLocation } from "react-router-dom"
import {
    SiJavascript,
    SiReact,
    SiHtml5,
    SiTailwindcss,
    // SiCss3,
    SiNodedotjs,
    SiExpress,
    SiMongodb,
    SiFramer
} from 'react-icons/si';

const skills = [
    { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
    { name: 'React', icon: SiReact, color: '#61DAFB' },
    { name: 'HTML', icon: SiHtml5, color: '#E34F26' },
    { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4' },
    // { name: 'CSS', icon: SiCss3, color: '#663399' },
    { name: 'Node.js', icon: SiNodedotjs, color: '#5FA04E' },
    { name: 'Express', icon: SiExpress, color: '#FFFFFF' },
    { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
    { name: 'Framer Motion', icon: SiFramer, color: '#0055FF' },
]

export default function Pp({ user, editable }) {
    const personal = user.id === 'local-builder'
    const names = (user.name || user.id).split(' ')
    const key = 'squareone.profile.' + user.id
    const [profile, setProfile] = useState(() => {
        const initial = personal ? { firstName: 'Yash', lastName: 'Singh Bisht', username: 'thunderbeast37', country: 'Delhi, India', gender: 'Male', email: 'yashbisht0007@gmail.com', phone: '+91 8076541734', bio: 'Currently pursuing a BCA in Computer from Yash Singh Bisht, with an anticipated graduation in 2027. Eager to apply and expand my knowledge in the field. I am keen on exploring opportunities to build a strong foundation for my career. I am looking forward to building up my skills.', course: 'Bachelor of Computer Applications', college: 'iitm', university: 'Guru Gobind Singh Indraprastha University (GGSIPU)', year: '2027' } : {
            firstName: names[0], lastName: names.slice(1).join(' '), username: user.username || user.id,
            bio: user.bio, course: user.course, college: user.college, university: user.university, year: user.year,
            country: user.country, avatar: user.avatar
        }
        try { return {...initial, ...JSON.parse(localStorage.getItem(key))} } catch {return initial}
    })
    const [draft, setDraft] = useState(profile)
    function bind(name) { return { value: draft[name] || '', onChange: e => setDraft({...draft, [name]: e.target.value}) } }
    function commit() { localStorage.setItem(key, JSON.stringify(draft)); setProfile(draft); setClose(false); window.dispatchEvent(new Event('squareone-profile')) }

    const settings = [
        { name: 'Basic Info', icon: 'user' },
        { name: 'Email', icon: 'envelope-simple' },
        { name: 'Education Details', icon: 'graduation-cap' },
        { name: 'Experience', icon: 'suitcase' },
        { name: 'Links', icon: 'link' },
        { name: 'Contact', icon: 'phone' }
    ]

    const input = 'flex-1 w-full border rounded-xl text- bg-bg h-10 flex item-center px-3 outline-0 border-accent/30 border-dashe'
    const [close, setClose] = useState(false)
    const [select, setSelect] = useState('Basic Info')

    const skillNames = Array.isArray(user.skills) ? user.skills : (user.skills || '').split(/[·,|\uFFFD]/)
    const displayedSkills = personal ? skills : skillNames.map(s => s.trim()).filter(Boolean).map(name => skills.find(s => s.name.toLowerCase() === name.toLowerCase()) || {name})
    const social = ['x-logo', 'instagram-logo', 'facebook-logo', 'linkedin-logo']

    const d = [
        { name: profile.gender, icon: 'user-circle' },
        { name: profile.country, icon: 'map-pin' },
        { name: profile.phone, icon: 'phone' },
        { name: profile.email, icon: 'envelope-simple' },
        { name: personal ? 'Resume' : '', icon: 'read-cv-logo' },
    ].filter(item => item.name)

    function Education() {
        if (!profile.course && !profile.college && !profile.university) return <p className='text-sm text-muted-text'>Education details haven’t been added yet.</p>
        return (
            <div className='grid grid-cols-2 pt-8 gap-4'>

                <div className='flex items-center gap-3 border p-3 rounded-2xl border-border-10 relative bg-[#EFF0F1]'>
                    <div className='flex items-center text-xs tracking-wide gap-2 mb-3 border absolute p-2 px-4 rounded-t-2xl bg-accent text-bg -z-1 -top-7.5 left-4'>
                        {personal ? <><p>Jul 2024</p><i className='ph ph-arrow-right'></i><p>May {profile.year}</p></> : profile.year}
                    </div>
                    <div className='border aspect-square w-10 h-10 p-8 border-border-10 rounded-2xl bg-bg flex items-center justify-center relative'>
                        <i className='ph ph-graduation-cap text-accent text-3xl'></i>
                    </div>

                    <div>
                        <h1 className='font-bold tracking-wide'>{profile.course}</h1>
                        <p className='text-sm text-muted-text'>{[profile.university, profile.college].filter(Boolean).join(', ')}</p>
                    </div>
                </div>

            </div>
        )
    }

    function Skills() {
        return (
            <div className="gri flex gap-3">
                {displayedSkills.map(({ name, icon: Icon, color }) => (
                    <div key={name} className="flex items-center justify-center gap-2 bg-muted-bg border border-border-10 rounded-lg p-1.5 px-3">
                        {Icon && <Icon size={16} color={color} />}
                        <span className="text-sm ">{name}</span>
                    </div>
                ))}
            </div>
        )
    }

    function Certificates() {
        const certificates = personal ? [{ title: 'Round 1 (Online)', issuer: 'Maharaja Surajmal Institute of Technology (MSIT), New Delhi', award: 'Participant', date: 'Nov 2025' }] : user.certificates || []
        if (!certificates.length) return <p className='text-sm text-muted-text'>No certificates added yet.</p>
        return (
            <div className="grid grid-cols-3 gap-3">
                {certificates.map(({ title, issuer, award, date }) => (
                    <div key={title + issuer} className="flex flex-col justify-center gap-4 bg-muted-bg border border-border-10 rounded-2xl p-2 px-3">
                        <div className=''>
                            <h1 className='font-bold text-lg'>{title}</h1>
                            <p className='text-muted-text text-xs'>{issuer}</p>
                        </div>

                        <div className='flex items-center gap-2'>
                            <p className='border border-border-10 px-1.5 p-0.5 text-xs rounded-md bg-bg'>{award}</p>
                            <div className=' text-xs text-muted-text flex items-center gap-2'>
                                <i className='ph ph-calendar-blank text-sm'></i>
                                <p>{date}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        )
    }

    const Sections = [
        { section: 'Education', content: <Education /> },
        { section: 'Skills', content: <Skills /> },
        { section: 'Certificates', content: <Certificates /> },
    ]

    return (
        <div className="w-full max-w-7xl rounded-3xl flex flex-col">

            <div className='w-full borde border-border-10 bg-muted-b px-6 rounded-3xl relative'>

                <div className=' absolute w-full top-0 left-0 px-'>
                    <div className='bg-text w-full h-90 rounded-3xl overflow-clip'>
                        {/* <img src="/images/tech.jpg" className='w-full h-full' /> */}
                    </div>
                </div>

                <div className='flex justify-between w-full px-4 pr-6 borde mt-68 relative'>

                    <div className='flex items-center gap-4 w-full'>
                        <div className='w-36 h-36 shrink-0 rounded-full p-1.5 bg-bg z-9 overflow-clip'>
                            {personal || profile.avatar ? <img src={profile.avatar || '/profile/profile.jpg'} alt="" className="object-cover w-full h-full rounded-full" /> : <span className="grid h-full place-items-center rounded-full bg-accent-soft text-4xl font-bold text-accent">{[profile.firstName, profile.lastName].map(name => name?.[0]).join('')}</span>}
                        </div>

                        <div className='flex flex-col gap-4 w-full'>
                            <div className='flex items-center justify-between w-full'>
                                <div className='text-bg'>
                                    <h1 className='text-3xl tracking-tight font-bold'>{profile.firstName} {profile.lastName}</h1>
                                    <h1 className='text-lg tracking-tight text-bg/50 leading-5'>@{profile.username}</h1>
                                </div>


                                <div className='flex gap-4 pt-1'>
                                    <div className='flex items-center gap-1.5'>
                                        {personal && social.map((item) => (
                                            <i className={`ph ph-${item} border  text-accent rounded-full border-white/20 cursor-pointer bg-muted-bg text-2xl p-1`}></i>
                                        ))}
                                    </div>

                                    <div className='borde border-accent/50 bg-white rounded-full flex items-center gap-2 p-1 px-3 text-accent'>
                                        <i className='ph ph-share-network text-sm'></i>
                                        <p className='text-sm '>Share</p>
                                    </div>
                                </div>
                            </div>

                            <div className='flex items-center justify-between'>
                                <div className='flex gap-3'>
                                    {d.map((item, i) => (
                                        <div className='border cursor-pointer flex items-center gap-1.5 bg-muted-bg rounded-lg p-1 border-border-10 px-2'>
                                            <i className={`ph ph-${item.icon}`}></i>
                                            <h1 className='text-xs tracking-wide'>{item.name}</h1>
                                        </div>
                                    ))}
                                </div>

                                {editable && <div onClick={() => {setDraft(profile); setClose(true)}} className='border text-bg bg-accent cursor-pointer flex items-center gap-2 rounded-lg p-1.5 border-border-10 px-2 tracking-tight'>
                                    <i className='ph ph-pencil-simple'></i>
                                    <h1 className='text-xs tracking-wide'>Edit Profile</h1>
                                </div>}

                            </div>

                        </div>
                    </div>



                </div>

                <div className='flex justify-between items-end px-4 pl-44'>
                    <p className='w-4xl leading-5 text-justify text- tracking-wid'>{profile.bio}</p>
                </div>

                <div>
                    {Sections.map((item, i) => (
                        <div key={item.section} className='flex flex-col gap-5'>
                            <div className='mt-5 px-4 py-'>
                                <h1 className='text-2xl font-bold mb-4'>{item.section}</h1>
                                <div>{item.content}</div>
                            </div>
                            <div className={` ${i === Sections.length - 1 ? ' border-t-0' : ' border-border-10/50 border-t'}`}></div>
                        </div>
                    ))}
                </div>



            </div>

            {editable && close && (
                <div onClick={() => setClose(false)} className='w-full h-full bg-text/70 backdrop-blur-xs fixed inset-0 z-999999 flex justify-center items-center'>

                    <div onClick={e => e.stopPropagation()} className="rounded-3xl relative w-6xl h-166 bg-[#EFF0F1] z-2 max-w-7xl border mt-0 border-border-10 p-4 flex gap-3">
                        <i onClick={() => setClose(false)} className='ph ph-x absolute right-4 z-3 top-4 cursor-pointer text-xl text-muted-text'></i>

                        <div className='w-80 border pr-4 border-border-10 bg-bg p-4 rounded-3xl'>
                            <h1 className='mb-3 text-accent tracking-tight text-2xl font-bold p-2'>Edit Profile </h1>
                            <div className='flex flex-col gap-1.5'>
                                {settings.map((item, i) => (
                                    <div onClick={() => setSelect(item.name)} className={`${select === item.name ? 'bg-accent text-bg border-border-10' : ' hover:border hover:border-border-10 hover:bg-muted-bg'} flex items-center border border-border-10/0 gap-2 p-1.5 px-3 cursor-pointer rounded-lg`}>
                                        <i className={`ph ph-${item.icon} text-lg`}></i>
                                        <p className=' capitalize'>{item.name}</p>
                                    </div>
                                ))}
                            </div>
                        </div>


                        <div className='flex w-full p-4 flex-col relative min-w-0'>

                            <div className='mb-8'>
                                <h1 className='font-bold text-2xl'>{select}</h1>
                                <p className='text-muted-text text-sm'>
                                    {select === 'Basic Info' && 'Manage your personal information.'}
                                    {select === 'Email' && 'Manage your email address and verification.'}
                                    {select === 'Education Details' && 'Add your educational background.'}
                                    {select === 'Experience' && 'Manage your work experience.'}
                                    {select === 'Links' && 'Connect your social media and portfolio.'}
                                    {select === 'Contact' && 'How can we reach you?'}
                                </p>
                            </div>

                            <div className='flex-1 overflow-y-auto pb-20'>

                                {select === 'Basic Info' && (
                                    <div className='grid grid-cols-2 gap-4 px-4'>
                                        <div>
                                            <h1 className='px-1 text-sm mb-1'>First Name *</h1>
                                            <input {...bind('firstName')} type="text" className={input} placeholder='Enter first name' />
                                        </div>

                                        <div>
                                            <h1 className='px-1 text-sm mb-1'>Last Name *</h1>
                                            <input {...bind('lastName')} type="text" className={input} placeholder='Enter last name' />
                                        </div>

                                        <div>
                                            <h1 className='px-1 text-sm mb-1'>Username *</h1>
                                            <input {...bind('username')} type="text" className={input} placeholder='@username' />
                                        </div>

                                        <div>
                                            <h1 className='px-1 text-sm mb-1'>Country *</h1>
                                            <input {...bind('country')} type="text" className={input} placeholder='Enter country' />
                                        </div>

                                        <div>
                                            <h1 className='px-1 text-sm mb-1'>Date of Birth</h1>
                                            <input {...bind('birthDate')} type="date" className={input} />
                                        </div>

                                        <div>
                                            <h1 className='px-1 text-sm mb-1'>Gender</h1>
                                            <select {...bind('gender')} className={input}>
                                                <option value="">Select gender</option>
                                                <option>Male</option>
                                                <option>Female</option>
                                                <option>Other</option>
                                                <option>Prefer not to say</option>
                                            </select>
                                        </div>

                                        <div className='col-span-2'>
                                            <h1 className='px-1 text-sm mb-1'>Bio</h1>
                                            <textarea {...bind('bio')}
                                                rows={5}
                                                className={`${input} h-auto py-3 resize-none`}
                                                placeholder='Tell us about yourself...'
                                            />
                                        </div>
                                    </div>
                                )}

                                {select === 'Email' && (
                                    <div className='flex flex-col gap-4 px-4'>
                                        <div>
                                            <h1 className='px-1 text-sm mb-1'>Email Address *</h1>
                                            <div className='flex items-center gap-3'>
                                                <input {...bind('email')} type="email" className={input} placeholder='Enter email address' />
                                                <button type="button" onClick={commit} className='border border-border-10 bg-muted-bg rounded-xl px-4 py-2 text-sm whitespace-nowrap'>
                                                    Verify Email
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {select === 'Education Details' && (
                                    <div className='grid grid-cols-2 gap-4 px-4'>
                                        <div>
                                            <h1 className='px-1 text-sm mb-1'>Degree Type *</h1>
                                            <select {...bind('degree')} className={input}>
                                                <option value="">Select degree</option>
                                                <option>Bachelor's</option>
                                                <option>Master's</option>
                                                <option>Diploma</option>
                                                <option>PhD</option>
                                            </select>
                                        </div>

                                        <div>
                                            <h1 className='px-1 text-sm mb-1'>Course *</h1>
                                            <input {...bind('course')} type="text" className={input} placeholder='Enter course' />
                                        </div>

                                        <div className='col-span-2'>
                                            <h1 className='px-1 text-sm mb-1'>College / Institution *</h1>
                                            <input {...bind('college')} type="text" className={input} placeholder='Enter college name' />
                                        </div>

                                        <div>
                                            <h1 className='px-1 text-sm mb-1'>University</h1>
                                            <input {...bind('university')} type="text" className={input} placeholder='Enter university' />
                                        </div>

                                        <div>
                                            <h1 className='px-1 text-sm mb-1'>Graduation Year</h1>
                                            <input {...bind('year')} type="number" className={input} placeholder='2027' />
                                        </div>
                                    </div>
                                )}

                                {select === 'Experience' && (
                                    <div className='grid grid-cols-2 gap-4 px-4'>
                                        <div>
                                            <h1 className='px-1 text-sm mb-1'>Job Title</h1>
                                            <input {...bind('role')} type="text" className={input} placeholder='Frontend Developer' />
                                        </div>

                                        <div>
                                            <h1 className='px-1 text-sm mb-1'>Company Name</h1>
                                            <input {...bind('company')} type="text" className={input} placeholder='Enter company name' />
                                        </div>

                                        <div>
                                            <h1 className='px-1 text-sm mb-1'>Employment Type</h1>
                                            <select {...bind('employment')} className={input}>
                                                <option value="">Select type</option>
                                                <option>Full Time</option>
                                                <option>Part Time</option>
                                                <option>Internship</option>
                                                <option>Freelance</option>
                                            </select>
                                        </div>

                                        <div>
                                            <h1 className='px-1 text-sm mb-1'>Duration</h1>
                                            <input {...bind('duration')} type="text" className={input} placeholder='e.g. 6 months' />
                                        </div>

                                        <div className='col-span-2'>
                                            <h1 className='px-1 text-sm mb-1'>Description</h1>
                                            <textarea {...bind('experience')} rows={5} className={`${input} h-auto py-3 resize-none`} placeholder='Describe your experience...' />
                                        </div>
                                    </div>
                                )}

                                {select === 'Links' && (
                                    <div className='flex flex-col gap-4 px-4'>
                                        {['GitHub', 'LinkedIn', 'Portfolio', 'Instagram', 'X / Twitter'].map((item) => (
                                            <div key={item}>
                                                <h1 className='px-1 text-sm mb-1'>{item}</h1>
                                                <input {...bind(item)} type="url" className={input} placeholder={`Enter ${item} URL`} />
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {select === 'Contact' && (
                                    <div className='flex flex-col gap-4 border-b border-border-10 pb-6 px-4'>
                                        <div>
                                            <h1 className='px-1 text-sm mb-1'>Email Address *</h1>
                                            <div className='flex items-center gap-4'>
                                                <input {...bind('email')} type="email" className={input} placeholder='Enter email address' />
                                                <button type="button" onClick={commit} className='border border-border-10 p-2 bg-muted-bg rounded-xl px-3 text-sm whitespace-nowrap'>
                                                    Verify Email
                                                </button>
                                            </div>
                                        </div>

                                        <div>
                                            <h1 className='px-1 text-sm mb-1'>Phone Number *</h1>
                                            <input {...bind('phone')} type="tel" className={input} placeholder='Enter phone number' />
                                        </div>
                                    </div>
                                )}

                            </div>

                            <div className='absolute right-0 bottom-0 z-3 flex gap-3 justify-end w-full bg-[#EFF0F1]'>
                                <button type="button" onClick={() => setClose(false)} className='border cursor-pointer bg-muted-bg border-border-10 rounded-lg p-1.5 px-3 text-sm'> Cancel</button>
                                <button type="button" onClick={commit} className='border cursor-pointer text-bg bg-accent border-border-10 rounded-lg p-1.5 px-3 text-sm'> Save Profile</button>
                            </div>

                        </div>

                    </div>
                </div>

            )}
        </div>

    )
}