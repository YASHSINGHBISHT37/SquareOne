import React, { useState, useRef } from 'react'
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import { useNavigate } from 'react-router-dom'
import { sections } from '../data'

const FormContext = React.createContext(null)
function useFields() {
    const { fields, setFields } = React.useContext(FormContext)
    function update(name, value) { setFields(previous => ({ ...previous, [name]: value })) }
    function bind(name) { return { value: fields[name] ?? '', onChange: e => update(name, e.target.value), 'aria-label': name } }
    return { fields, update, bind }
}

import TextAlign from '@tiptap/extension-text-align'
import Superscript from '@tiptap/extension-superscript'
import Subscript from '@tiptap/extension-subscript'
import Image from '@tiptap/extension-image'

const input = 'flex-1 w-full border bor rounded-xl text-sm bg-bg h-10 flex item-center px-3 outline-0 border-accent/30 border-dashed'

function ToxEditer() {
    const { fields, update } = useFields()
    const fileRef = useRef(null)
    const editor = useEditor({
        content: fields.description || '',
        onUpdate: ({ editor }) => update('description', editor.getHTML()),
        extensions: [StarterKit, Superscript, Subscript, Image, TextAlign.configure({ types: ['paragraph', 'heading'] }),], shouldRerenderOnTransaction: true,
        editorProps: { attributes: { class: 'max-h-100 h-100 overflow-y-auto rounded-2xl border border-border-20 p-4 text-sm bg-bg outline-none [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_img]:max-w-80 [&_img]:rounded-lg [&_img]:my-2', }, }
    })

    if (!editor) return null
    const c = () => editor.chain().focus()

    const groups = [
        [
            { icon: 'ph-text-b', run: () => c().toggleBold().run(), on: editor.isActive('bold') },
            { icon: 'ph-text-italic', run: () => c().toggleItalic().run(), on: editor.isActive('italic') },
            { icon: 'ph-text-underline', run: () => c().toggleUnderline().run(), on: editor.isActive('underline') },
            { icon: 'ph-text-strikethrough', run: () => c().toggleStrike().run(), on: editor.isActive('strike') },
        ],
        [
            { icon: 'ph-text-align-left', run: () => c().setTextAlign('left').run(), on: editor.isActive({ textAlign: 'left' }) },
            { icon: 'ph-text-align-center', run: () => c().setTextAlign('center').run(), on: editor.isActive({ textAlign: 'center' }) },
            { icon: 'ph-text-align-right', run: () => c().setTextAlign('right').run(), on: editor.isActive({ textAlign: 'right' }) },
            { icon: 'ph-text-align-justify', run: () => c().setTextAlign('justify').run(), on: editor.isActive({ textAlign: 'justify' }) },
        ],
        [
            { icon: 'ph-list-bullets', run: () => c().toggleBulletList().run(), on: editor.isActive('bulletList') },
            { icon: 'ph-list-numbers', run: () => c().toggleOrderedList().run(), on: editor.isActive('orderedList') },
        ],
        [
            { icon: 'ph-scissors', run: () => { editor.commands.focus(); document.execCommand('cut') } },
            { icon: 'ph-copy', run: () => { editor.commands.focus(); document.execCommand('copy') } },
        ],
        [
            { icon: 'ph-text-superscript', run: () => c().toggleSuperscript().run(), on: editor.isActive('superscript') },
            { icon: 'ph-text-subscript', run: () => c().toggleSubscript().run(), on: editor.isActive('subscript') },
        ],
    ]

    const addImage = (e) => {
        const file = e.target.files[0]
        if (!file) return
        const reader = new FileReader()
        reader.onload = () => c().setImage({ src: reader.result }).run()
        reader.readAsDataURL(file)
        e.target.value = ''
    }

    return (
        <div className='borde border-border-20 rounded-2xl overflow-hidden'>
            {/* TOOLBAR */}
            <div className='flex items-center gap-6 flex-wrap p-3 border rounded-2xl border-border-20  mb-2 bg-bg'>
                {groups.map((g, gi) => (
                    <div key={gi} className='flex items-center gap-1'>
                        {g.map((t) => (
                            <button key={t.icon} type='button' onMouseDown={(e) => { e.preventDefault(); t.run() }} className={`w-8 h-8 flex items-center justify-center rounded-lg text-lg cursor-pointer transition-colors ${t.on ? 'bg-white text-accent border border-border-10' : 'text-blue-00 hover:bg-muted-bg '}`}>
                                <i className={`ph ${t.icon}`}></i>
                            </button>
                        ))}
                    </div>
                ))}

                <button type='button' onMouseDown={(e) => { e.preventDefault(); fileRef.current.click() }} className='w-8 h-8 flex items-center justify-center rounded-lg text-lg hover:bg-blue-50 cursor-pointer' >
                    <i className='ph ph-image'></i>
                </button>

                <input ref={fileRef} type='file' accept='image/*' hidden onChange={addImage} />
            </div>

            {/* EDITOR */}
            <EditorContent editor={editor} />
        </div>
    )
}

function Basic() {
    const { fields, update, bind } = useFields()

    return (
        <div className='flex flex-col gap-6'>

            <div className=' border border-border-10 p-6 rounded-2xl h- flex flex-col gap-6 bg-muted-bg'>
                <div className='grid grid-cols-2 gap-6'>
                    <div className='flex-1'>
                        <h1 className='px-1 text-sm mb-1'>Opportunity Title <span className='text-warn'>*</span></h1>
                        <input {...bind('title')} type="text" className={input} placeholder='Enter Event, Compititions, Hackathon.....' />
                        <p className='text-warn text-xs px-1 pt-0.5 hidden'>Minimum 3 characters in title is required</p>
                    </div>
                    <div className='flex-1'>
                        <h1 className='px-1 text-sm mb-1'>Organisation Name <span className='text-warn'>*</span></h1>
                        <input {...bind('college')} type="text" className={input} placeholder='Enter Event, Compititions, Hackathon.....' />
                        <p className='text-warn text-xs px-1 pt-0.5 hidden'>Minimum 3 characters in title is required</p>
                    </div>
                    <div className='flex-1'>
                        <h1 className='px-1 text-sm mb-1'>Opportunity Type <span className='text-warn'>*</span></h1>
                        <input {...bind('type')} type="text" className={input} placeholder='Enter Event, Compititions, Hackathon.....' />
                        <p className='text-warn text-xs px-1 pt-0.5 hidden'>Minimum 3 characters in title is required</p>
                    </div>
                    <div className='flex-1'>
                        <h1 className='px-1 text-sm mb-1'>Company Website URL <span className='text-warn'>*</span></h1>
                        <input {...bind('website')} type="text" className={input} placeholder='Enter Event, Compititions, Hackathon.....' />
                        <p className='text-warn text-xs px-1 pt-0.5 hidden'>Minimum 3 characters in title is required</p>
                    </div>
                    <div className='flex-1'>
                        <h1 className='px-1 text-sm mb-1'>Location <span className='text-warn'>*</span></h1>
                        <input {...bind('location')} type="text" className={input} placeholder='Enter Event, Compititions, Hackathon.....' />
                        <p className='text-warn text-xs px-1 pt-0.5 hidden'>Minimum 3 characters in title is required</p>
                    </div>
                    <div className='flex-1'>
                        <h1 className='px-1 text-sm mb-1'>Company Website URL <span className='text-warn'>*</span></h1>
                        <input {...bind('secondaryWebsite')} type="text" className={input} placeholder='Enter Event, Compititions, Hackathon.....' />
                        <p className='text-warn text-xs px-1 pt-0.5 hidden'>Minimum 3 characters in title is required</p>
                    </div>
                </div>
            </div>

            <div className='w-full border-b border-border-10'></div>

            <div className='flex flex-col gap-4'>
                <div>
                    <h1 className='tracking-tight text-xl'>Overview</h1>
                    <p className='text-xs tracking-wide text-muted-text'>Include Rules, Eligibility, Process, Format, etc.</p>
                </div>

                <textarea {...bind('overview')} className='h-50 outline-0 border p-3 bg-muted-bg px-4 text-sm border-border-10 w-full rounded-2xl' placeholder='Enter Event, Compititions, Hackathon.....' />

            </div>

            <div className='w-full border-t border-border-10'></div>

            <div className='flex flex-col gap-4'>
                <div>
                    <h1 className='tracking-tight text-xl'>Description</h1>
                    <p className='text-xs tracking-wide text-muted-text'>Include Rules, Eligibility, Process, Format, etc.</p>
                </div>

                <div className='border border-border-10 rounded-2xl flex flex-col gap-6 bg-muted-b p-6 bg-muted-bg'>
                    <ToxEditer />
                </div>
            </div>

            <div className='w-full border-t border-border-10'></div>

            <div className='flex flex-col gap-4'>
                <div>
                    <h1 className='tracking-tight text-xl'>Opportunity Mode & Participation Type</h1>
                    <p className='text-xs tracking-wide text-muted-text'>Add important dates in this section like round start and end dates, Grand Finale date, etc. (max. 15)</p>
                </div>

                <div className='w-full'>
                    <div className=' border border-border-10 rounded-2xl bg-muted-bg p-6 flex flex-col gap-6'>
                        <div>
                            <p className='mb-2 text-sm'>Participation Type</p>
                            <div className='flex gap-4'>
                                <button aria-pressed={fields.participation === 'Individual'} onClick={() => update('participation', 'Individual')} className='aria-pressed:ring-2 aria-pressed:ring-accent cursor-pointer flex items-center justify-center gap-1 border rounded-xl text-sm bg-bg h-10 px-3 outline-0 border-accent/30 border-dashed'>
                                    <i className='ph ph-user text-'></i>
                                    <h1 className='px-1 text-xs'>Individual</h1></button>

                                <button aria-pressed={fields.participation === 'Team Participation'} onClick={() => update('participation', 'Team Participation')} className='aria-pressed:ring-2 aria-pressed:ring-accent cursor-pointer flex items-center justify-center gap-1 border rounded-xl text-sm bg-bg h-10 px-3 outline-0 border-accent/30 border-dashed'>
                                    <i className='ph ph-user text-'></i>
                                    <h1 className='px-1 text-xs'>Team Participation</h1></button>
                            </div>
                        </div>

                        <div>
                            <p className='mb-2 text-sm'>Set team size</p>
                            <div className='grid grid-cols-2 gap-4 '>
                                <div className='cursor-text flex items-center justify-between border rounded-xl text-sm bg-bg h-10 outline-0 border-accent/30 border-dashed'>
                                    <h1 className='text-muted-text h-full flex items-center w-12 justify-center'>Min:</h1>
                                    <input {...bind('min')} type="number" placeholder='1' className='flex-1 outline-0 h-full' />
                                    <div className='flex flex-col items-center w-8 h-full text-muted-text justify-between py-1.5 text-xs borde'>
                                        <i className='ph ph-caret-up cursor-pointer'></i>
                                        <i className='ph ph-caret-down cursor-pointer'></i>
                                    </div>
                                </div>

                                <div className='cursor-text flex items-center justify-between border rounded-xl text-sm bg-bg h-10 outline-0 border-accent/30 border-dashed'>
                                    <h1 className='text-muted-text h-full flex items-center w-12 justify-center'>Max:</h1>
                                    <input {...bind('max')} type="number" placeholder='4' className='flex-1 outline-0 h-full' />
                                    <div className='flex flex-col items-center w-8 h-full text-muted-text justify-between py-1.5 text-xs borde'>
                                        <i className='ph ph-caret-up cursor-pointer'></i>
                                        <i className='ph ph-caret-down cursor-pointer'></i>
                                    </div>
                                </div>
                            </div>
                        </div>


                        <div>
                            <p className='mb-2 text-sm'>Mode of Opportunity</p>
                            <div className='flex gap-4'>
                                <button aria-pressed={fields.mode === 'Online'} onClick={() => update('mode', 'Online')} className='aria-pressed:ring-2 aria-pressed:ring-accent cursor-pointer flex items-center justify-center gap-1 border rounded-xl text-sm bg-bg h-10 px-3 outline-0 border-accent/30 border-dashed'>
                                    <i className='ph ph-user text-'></i>
                                    <h1 className='px-1 text-xs'>Online</h1></button>

                                <button aria-pressed={fields.mode === 'Offline'} onClick={() => update('mode', 'Offline')} className='aria-pressed:ring-2 aria-pressed:ring-accent cursor-pointer flex items-center justify-center gap-1 border rounded-xl text-sm bg-bg h-10 px-3 outline-0 border-accent/30 border-dashed'>
                                    <i className='ph ph-user text-'></i>
                                    <h1 className='px-1 text-xs'>Offline</h1></button>

                                <button aria-pressed={fields.mode === 'Hybrid'} onClick={() => update('mode', 'Hybrid')} className='aria-pressed:ring-2 aria-pressed:ring-accent cursor-pointer flex items-center justify-center gap-1 border rounded-xl text-sm bg-bg h-10 px-3 outline-0 border-accent/30 border-dashed'>
                                    <i className='ph ph-user'></i>
                                    <h1 className='px-1 text-xs'>Hybrid</h1></button>
                            </div>
                        </div>

                        <div>
                            <div className='flex items-center gap-4 '>
                                <div className='flex flex-col w-full'>
                                    <p className='mb-2 px-1 text-sm'>Location</p>
                                    <input {...bind('address')} type="text" placeholder='Enter address of the location where your event will be held' className='outline-0 h-10 bg-bg border border-dashed rounded-xl px-3 text-sm border-accent/30 w-full' />
                                </div>


                                <div className='flex flex-col w-full'>
                                    <p className='mb-2 px-1 text-sm'>City</p>
                                    <input {...bind('city')} type="text" placeholder='select city' className='outline-0 h-10 bg-bg border border-dashed rounded-xl px-3 text-sm border-accent/30 w-full' />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}

function Rounds() {
    const { fields, update, bind } = useFields()
    return (
        <div>
            <div className=' border border-border-10 p-6 rounded-2xl flex flex-col gap-6 bg-muted-bg'>

                <div className='grid grid-cols-3 gap-6'>
                    <div className='flex-1'>
                        <h1 className='px-1 text-sm mb-1'>Round Name <span className='text-warn'>*</span></h1>
                        <input {...bind('roundName')} type="text" className={input} placeholder='Enter Event, Compititions, Hackathon.....' />
                        <p className='text-warn text-xs px-1 pt-0.5 hidden'>Minimum 3 characters in title is required</p>
                    </div>

                    <div className='flex-1'>
                        <h1 className='px-1 text-sm mb-1'>Start <span className='text-warn'>*</span></h1>
                        <input {...bind('roundStart')} type="text" className={input} placeholder='Enter Event, Compititions, Hackathon.....' />
                        <p className='text-warn text-xs px-1 pt-0.5 hidden'>Minimum 3 characters in title is required</p>
                    </div>

                    <div className='flex-1'>
                        <h1 className='px-1 text-sm mb-1'>End <span className='text-warn'>*</span></h1>
                        <input {...bind('roundEnd')} type="text" className={input} placeholder='Enter Event, Compititions, Hackathon.....' />
                        <p className='text-warn text-xs px-1 pt-0.5 hidden'>Minimum 3 characters in title is required</p>
                    </div>
                </div>

                <div className='flex-1'>
                    <h1 className='px-1 text-sm mb-1'>Round Name <span className='text-warn'>*</span></h1>
                    <textarea {...bind('roundDescription')} className='h-50 outline-0 border bg-bg border-accent/30 p-3 px-4 text-sm border-dashed w-full rounded-xl' placeholder='Enter Event, Compititions, Hackathon.....' />
                    <p className='text-warn text-xs px-1 pt-0.5 hidden'>Minimum 3 characters in title is required</p>
                </div>
            </div>


            {(fields.rounds || []).map((round, i) => <div key={i} className='border border-accent/30 p-4 rounded-2xl mt-4 bg-muted-bg'>
                <h2 className='text-xl font-bold'>{round.title}</h2><p>{round.sub}</p><small>{round.startDate} – {round.endDate}</small>
                <button className='ml-4' onClick={() => update('rounds', fields.rounds.filter((_, index) => index !== i))}>Remove round</button>
            </div>)}
        </div>
    )
}

function FAQs() {
    const { fields, update, bind } = useFields()
    return (
        <div>
            <div className=' border border-dashed p-6 rounded-2xl border-accent h- flex flex-col gap-6 bg-muted-bg'>
                <div className='flex-1'>
                    <h1 className='px-1 text-sm mb-1'>Question <span className='text-warn'>*</span></h1>
                    <input {...bind('question')} type="text" className={input} placeholder='Enter Event, Compititions, Hackathon.....' />
                    <p className='text-warn text-xs px-1 pt-0.5 hidden'>Minimum 3 characters in title is required</p>
                </div>


                <div className='flex-1'>
                    <h1 className='px-1 text-sm mb-1'>Answer <span className='text-warn'>*</span></h1>
                    <textarea {...bind('answer')} className='h-50 outline-0 border bg-bg border-accent/30 p-3 px-4 text-sm border-dashed w-full rounded-xl' placeholder='Enter Event, Compititions, Hackathon.....' />
                    <p className='text-warn text-xs px-1 pt-0.5 hidden'>Minimum 3 characters in title is required</p>
                </div>
            </div>

            {fields.question && <div className='border border-border-10 p-4 rounded-2xl mt-4 bg-muted-bg'><strong>{fields.question}</strong><p>{fields.answer}</p></div>}
        </div>
    )
}

function AddInfo() {
    const { fields, update, bind } = useFields()
    return (
        <div className='flex flex-col gap-8'>

            <div className='flex flex-col gap-4'>
                <div className='flex items-center justify-between'>
                    <div>
                        <h1 className='tracking-tight text-xl'>Contact Info</h1>
                        <p className='text-xs tracking-wide text-muted-text'>Add details of the person (name, email, and phone) to help candidates with queries during the process.</p>
                    </div>

                    <div className=' w-8 h-8 border bor rounded-full flex items-center justify-center bg-accent text-bg'>
                        <i className='ph ph-plus'></i>
                    </div>
                </div>

                <div className=' border border-dashed p-6 rounded-2xl border-accent h- flex flex-col gap-6 bg-muted-bg'>
                    <div className='grid grid-cols-3 gap-6'>
                        <div className='flex-1'>
                            <h1 className='px-1 text-sm mb-1'>Name <span className='text-warn'>*</span></h1>
                            <input {...bind('contactName')} type="text" className={input} placeholder='Enter Event, Compititions, Hackathon.....' />
                            <p className='text-warn text-xs px-1 pt-0.5 hidden'>Minimum 3 characters in title is required</p>
                        </div>
                        <div className='flex-1'>
                            <h1 className='px-1 text-sm mb-1'>Email <span className='text-warn'>*</span></h1>
                            <input {...bind('email')} type="text" className={input} placeholder='Enter Event, Compititions, Hackathon.....' />
                            <p className='text-warn text-xs px-1 pt-0.5 hidden'>Minimum 3 characters in title is required</p>
                        </div>
                        <div className='flex-1'>
                            <h1 className='px-1 text-sm mb-1'>Mobile</h1>
                            <input {...bind('phone')} type="text" className={input} placeholder='Enter Event, Compititions, Hackathon.....' />
                            <p className='text-warn text-xs px-1 pt-0.5 hidden'>Minimum 3 characters in title is required</p>
                        </div>
                    </div>
                </div>

            </div>

            <div className='w-full border-t border-border-10'></div>

            <div className='flex flex-col gap-4'>
                <div className='flex items-center justify-between'>
                    <div>
                        <h1 className='tracking-tight text-xl'>Important Dates</h1>
                        <p className='text-xs tracking-wide text-muted-text'>Add important dates in this section like round start and end dates, Grand Finale date, etc. (max. 15)</p>
                    </div>

                    <div className=' w-8 h-8 border bor rounded-full flex items-center justify-center bg-accent text-bg'>
                        <i className='ph ph-plus'></i>
                    </div>
                </div>

                <div className=' border border-dashed p-6 rounded-2xl border-accent h- flex flex-col gap-6 bg-muted-bg'>
                    <div className='grid grid-cols-2 gap-6'>
                        <div className='flex-1'>
                            <h1 className='px-1 text-sm mb-1'>Date Title <span className='text-warn'>*</span></h1>
                            <input {...bind('dateTitle')} type="text" className={input} placeholder='Enter Event, Compititions, Hackathon.....' />
                            <p className='text-warn text-xs px-1 pt-0.5 hidden'>Minimum 3 characters in title is required</p>
                        </div>
                        <div className='flex-1'>
                            <h1 className='px-1 text-sm mb-1'>Date <span className='text-warn'>*</span></h1>
                            <input {...bind('extraDate')} type="text" className={input} placeholder='Enter Event, Compititions, Hackathon.....' />
                            <p className='text-warn text-xs px-1 pt-0.5 hidden'>Minimum 3 characters in title is required</p>
                        </div>
                    </div>
                </div>

            </div>

            <div className='w-full border-t border-border-10'></div>



            <div className='flex flex-col gap-4'>
                <div className='flex items-center justify-between'>
                    <div>
                        <h1 className='tracking-tight text-xl'>Attachments</h1>
                        <p className='text-xs tracking-wide text-muted-text'>Upload supporting documents for this Opportunity, such as instructions, additional guidelines or reference documents</p>
                    </div>

                    <div className=' w-8 h-8 border bor rounded-full flex items-center justify-center bg-accent text-bg'>
                        <i className='ph ph-plus'></i>
                    </div>
                </div>

                <div className=' border border-dashed p-4 rounded-2xl border-accent flex items-center justify-center bg-muted-bg cursor-pointer'>
                    <div className='flex items-center gap-1 text-accent'>
                        <i className='ph ph-paperclip'></i>
                        <label className='cursor-pointer text-sm'>{fields.attachmentName || 'Browse file'}<input type='file' className='sr-only' onChange={e => { const file = e.target.files[0]; if (file) { update('attachmentName', file.name); upload(file, 'attachment', update) } }} /></label>
                    </div>
                </div>

            </div>

        </div>
    )
}

function Dates() {
    const { fields, update, bind } = useFields()
    return (
        <div className='flex flex-col gap-6'>

            <div className=' border border-border-10 p-6 rounded-2xl flex-col bg-muted-bg grid grid-cols-2 gap-6'>
                <div className='flex items-center gap-3'>
                    <div className='flex-1'>
                        <h1 className='px-1 text-sm mb-1'>Applications Open <span className='text-warn'>*</span></h1>
                        <input {...bind('applyOpenDate')} type="text" className={input} placeholder='DD/MM/YY' />
                        <p className='text-warn text-xs px-1 pt-0.5 hidden'>Minimum 3 characters in title is required</p>
                    </div>
                    <div className='flex-1'>
                        <h1 className='px-1 text-sm mb-1'>Timing <span className='text-warn'>*</span></h1>
                        <input {...bind('applyOpenTime')} type="text" className={input} placeholder='HH:MM(24hrs)' />
                        <p className='text-warn text-xs px-1 pt-0.5 hidden'>Minimum 3 characters in title is required</p>
                    </div>
                </div>
                <div className='flex items-center gap-3'>

                    <div className='flex-1'>
                        <h1 className='px-1 text-sm mb-1'>Applications Close <span className='text-warn'>*</span></h1>
                        <input {...bind('applyCloseDate')} type="text" className={input} placeholder='DD/MM/YY' />
                        <p className='text-warn text-xs px-1 pt-0.5 hidden'>Minimum 3 characters in title is required</p>
                    </div>
                    <div className='flex-1'>
                        <h1 className='px-1 text-sm mb-1'>Timing <span className='text-warn'>*</span></h1>
                        <input {...bind('applyCloseTime')} type="text" className={input} placeholder='HH:MM(24hrs)' />
                        <p className='text-warn text-xs px-1 pt-0.5 hidden'>Minimum 3 characters in title is required</p>
                    </div>
                </div>
            </div>

            <div className=' border border-border-10 p-6 rounded-2xl flex-col bg-muted-bg grid grid-cols-2 gap-6'>
                <div className='flex items-center gap-3'>
                    <div className='flex-1'>
                        <h1 className='px-1 text-sm mb-1'>Event Open <span className='text-warn'>*</span></h1>
                        <input {...bind('eventOpenDate')} type="text" className={input} placeholder='DD/MM/YY' />
                        <p className='text-warn text-xs px-1 pt-0.5 hidden'>Minimum 3 characters in title is required</p>
                    </div>
                    <div className='flex-1'>
                        <h1 className='px-1 text-sm mb-1'>Timing <span className='text-warn'>*</span></h1>
                        <input {...bind('eventOpenTime')} type="text" className={input} placeholder='HH:MM(24hrs)' />
                        <p className='text-warn text-xs px-1 pt-0.5 hidden'>Minimum 3 characters in title is required</p>
                    </div>
                </div>
                <div className='flex items-center gap-3'>

                    <div className='flex-1'>
                        <h1 className='px-1 text-sm mb-1'>Event Close <span className='text-warn'>*</span></h1>
                        <input {...bind('eventCloseDate')} type="text" className={input} placeholder='DD/MM/YY' />
                        <p className='text-warn text-xs px-1 pt-0.5 hidden'>Minimum 3 characters in title is required</p>
                    </div>
                    <div className='flex-1'>
                        <h1 className='px-1 text-sm mb-1'>Timing <span className='text-warn'>*</span></h1>
                        <input {...bind('eventCloseTime')} type="text" className={input} placeholder='HH:MM(24hrs)' />
                        <p className='text-warn text-xs px-1 pt-0.5 hidden'>Minimum 3 characters in title is required</p>
                    </div>
                </div>
            </div>

            <div className=' border border-border-10 p-6 rounded-2xl h- flex flex-col bg-muted-bg'>
                <div className='grid grid-cols-2 gap-6'>
                    <div className='flex-1'>
                        <h1 className='px-1 text-sm mb-1'>Announcement of Results <span className='text-warn'>*</span></h1>
                        <input {...bind('resultsDate')} type="text" className={input} placeholder='DD/MM/YY' />
                        <p className='text-warn text-xs px-1 pt-0.5 hidden'>Minimum 3 characters in title is required</p>
                    </div>
                    <div className='flex-1'>
                        <h1 className='px-1 text-sm mb-1'>Timing <span className='text-warn'>*</span></h1>
                        <input {...bind('resultsTime')} type="text" className={input} placeholder='HH:MM(24hrs)' />
                        <p className='text-warn text-xs px-1 pt-0.5 hidden'>Minimum 3 characters in title is required</p>
                    </div>
                </div>
            </div>

        </div>
    )
}

const theme = ['#155DFC', '#960D5B', '#7C3AED', '#059669', '#DC2626', '#EA580C', '#0891B2', '#CA8A04', '#4338CA', '#DB2777'];

function Banner() {
    const { fields, update, bind } = useFields()
    return (
        <div className='borde flex flex-col gap-8 '>

            <div className='flex items-center gap-6'>
                <div className='flex-1'>
                    <div className='flex items-center justify-between text-sm mb-1 px-1'>
                        <h1 className=''>Banner for web / Thumbnail</h1>
                        <h1 className=' text-muted-text text-xs'>1920x600</h1>
                    </div>

                    <div className='w-full h-60 border bg-muted-bg/50 relative rounded-2xl border-border-10 p-0.5 cursor-pointer'>
                        <div className=' absolute top-1/2 flex flex-col items-center left-1/2 -translate-x-1/2 -translate-y-1/2'>
                            <i className="ph ph-file-arrow-up text-xl border-border-10 mb-2 bg-bg border rounded-full p-1.5"></i>
                            <label className='text-accent text-sm cursor-pointer'>{fields.bannerImg ? 'Change file' : 'Choose file'}<input type='file' accept='image/*' className='sr-only' onChange={e => upload(e.target.files[0], 'bannerImg', update)} /></label>{fields.bannerImg && <img alt='' src={fields.bannerImg} className='max-h-20 object-contain' />}
                            <p className='text-xs text-muted-text text-center'>Recommended image resolution is 1920x557</p>
                        </div>
                    </div>
                </div>

                <div className=''>
                    <div className='flex items-center justify-between text-sm mb-1 px-1'>
                        <h1 className=''>Logo</h1>
                        <h1 className=' text-muted-text text-xs'>600x600</h1>
                    </div>

                    <div className='h-60 aspect-square border relative bg-muted-bg/50 rounded-2xl border-border-10 p-0.5 cursor-pointer'>
                        <div className=' absolute top-1/2 flex flex-col items-center left-1/2 -translate-x-1/2 -translate-y-1/2'>
                            <i className="ph ph-file-arrow-up text-xl border-border-10 mb-2 bg-bg border rounded-full p-1.5"></i>
                            <label className='text-accent text-sm cursor-pointer'>{fields.logoImg ? 'Change file' : 'Choose file'}<input type='file' accept='image/*' className='sr-only' onChange={e => upload(e.target.files[0], 'logoImg', update)} /></label>{fields.logoImg && <img alt='' src={fields.logoImg} className='max-h-20 object-contain' />}
                            <p className='text-xs text-muted-text text-center'>Recommended image resolution is 1920x557</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className='w-full border-t border-border-10'></div>

            <div className='flex flex-col gap-2'>
                <div>
                    <h1 className='tracking-tight text-xl'>Theme Color</h1>
                    <p className='text-xs tracking-wide text-muted-text'>Add details of the person (name, email, and phone) to help candidates with queries during the process.</p>
                </div>

                <div className=' border border-border-10 p-6 rounded-2xl flex flex-col gap-6 bg-muted-bg'>
                    <div className='flex items-center gap-6'>

                        <div className='flex-1'>
                            <h1 className='px-1 text-sm mb-1'>Theme color <span className='text-warn'>*</span></h1>
                            <div className='flex items-center gap-2'>
                                {theme.map((item, i) => (
                                    <div key={item} onClick={() => update('theme', item)} className='w-10 h-10 border rounded-full border-dashed border-accent p-0.5 cursor-pointer'>
                                        <div style={{ background: item }} className='w-full h-full rounded-full'></div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className='w-xs'>
                            <h1 className='px-1 text-sm mb-1'>Use Hex Code</h1>
                            <div className='flex items-center border border-dashed border-accent/30 rounded-xl bg-bg h-10 gap-2 overflow-clip justify-between'>
                                <h1 className='w-10 text-center border-r border-accent/30 border-dashed h-full flex items-center justify-center'>#</h1>
                                <input {...bind('theme')} type="text" className='flex-1 outline-0 tracking-wide' placeholder='121212' />
                                <h1 style={{background: fields.theme}} className='w-10 text-center border-l border-accent/30 border-dashed h-full flex items-center justify-center'></h1>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
}

/* ---------------- Section content (by heading) ---------------- */
function upload(file, key, update) {
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => update(key, reader.result)
    reader.readAsDataURL(file)
}

function Section({ item }) {
    const { bind } = useFields()
    switch (item.head) {

        case 'Basic Details':
            return <Basic />

        case 'Prize & Rewards':
            return <label>Prize or reward<input className={input} {...bind('prize')} /></label>
        case 'Eligiblity':
            return <label>Who can register?<textarea className={input} {...bind('eligibility')} /></label>
        case 'Rounds':
            return <Rounds />

        case 'Dates & Deadlines':
            return <Dates />

        case 'Banner':
            return <Banner />

        case 'Additional Info':
            return <AddInfo />

        case 'Frequently Asked Questions':
            return <FAQs />

        default:
            return typeof item.sub === 'string' && item.sub ? <div className='text-sm text-text/70'>{item.sub}</div> : null
    }
}

const bar = [
    {
        head: 'Basic Details',
        code: 'Basic',
        sub: 'Provide basic details about the opportunity, participation type, mode of event, who can participate, and what skills are required.'
    },
    {
        head: 'Rounds',
        code: 'Rounds & Stages',
        sub: 'Define each stage of your Hiring Funnel. Arrange them in a sequence to clearly define the hiring process.'
    },
    {
        head: 'Prize & Rewards',
        code: 'Prize',
        sub: 'Mention awards and prizes, perks and other important details for this opportunity.'
    },
    {
        head: 'Eligiblity',
        code: 'Eligiblity',
        sub: 'Set eligibility rules to ensure that only relevant candidates apply to the opportunity Who can register?'
    },
    {
        head: 'Dates & Deadlines',
        code: 'Dates & Deadlines',
        sub: 'Add important dates in this section like event application start and end dates, Announcement  date, etc.'
    },
    {
        head: 'Banner',
        code: 'Banner',
        sub: 'Default banners will be applied if no custom desktop or mobile banners are uploaded. You can update them anytime and choose from available color themes.'
    },
    {
        head: 'Additional Info',
        code: 'Additional Info',
        sub: 'Manage additional details of your opportunity listing, including important dates, organizer contacts, documents, and gallery.'
    },
    {
        head: 'Frequently Asked Questions',
        code: 'FAQs',
        sub: 'Answer common questions candidates may have about this opportunity.'
    },
]

const milestones = { applyOpen: 'Applications open', applyClose: 'Applications close', eventOpen: 'Event opens', eventClose: 'Event closes', results: 'Results' }

export default function Create({ event, user, save }) {
    const navigate = useNavigate()
    const draftKey = 'squareone.draft.' + user.id + '.' + (event?.id || 'new')
    const [message, setMessage] = useState('')
    const [fields, setFields] = useState(() => {
        try { const draft = JSON.parse(localStorage.getItem(draftKey)); if (draft) return draft } catch {}
        const data = event?.data || {}
        const section = code => data.main?.find(item => item.code === code)?.sub
        return { ...data, description: section('Details'), overview: section('Overview'), eligibility: section('Eligibility'),
            rounds: section('Rounds & Stages') || [], prize: section('Prizes')?.[0]?.prize, question: section('FAQs')?.[0]?.question,
            answer: section('FAQs')?.[0]?.answer, contactName: section('Contact')?.[0]?.name, email: section('Contact')?.[0]?.email, phone: section('Contact')?.[0]?.phoneNo,
            min: event?.min || 1, max: event?.max || 1, participation: event?.max > 1 ? 'Team Participation' : 'Individual', mode: data.mode || 'Online', ...event?.form }
    })
    function pendingRound() {
        return { title: fields.roundName?.trim(), startDate: fields.roundStart, endDate: fields.roundEnd, sub: fields.roundDescription }
    }
    function addRound() {
        const round = pendingRound()
        if (!round.title) { setMessage('Enter a round name first.'); return }
        setFields(previous => ({ ...previous, rounds: [...previous.rounds, round], roundName: '', roundStart: '', roundEnd: '', roundDescription: '' }))
        setMessage('')
    }
    function saveDraft() {
        try { localStorage.setItem(draftKey, JSON.stringify(fields)); setMessage('Draft saved on this browser.') }
        catch { setMessage('Draft could not be saved. Try a smaller attachment or banner.') }
    }
    function next() {
        setMessage('')
        if (active !== 'FAQs') { setActive(bar[bar.findIndex(item => item.code === active) + 1].code); window.scrollTo(0, 0); return }
        const min = fields.participation === 'Individual' ? 1 : Number(fields.min)
        const max = fields.participation === 'Individual' ? 1 : Number(fields.max)
        if (!fields.title?.trim() || !fields.college?.trim() || !Number.isInteger(min) || !Number.isInteger(max) || min < 1 || max < min) {
            setActive('Basic'); setMessage('Enter a title, organisation and valid team size.'); return
        }
        const id = event?.id || crypto.randomUUID()
        const old = event?.data || {}
        const first = (rows, row) => [{ ...rows[0], ...row }, ...rows.slice(1)]
        const rounds = fields.roundName?.trim() ? [...fields.rounds, pendingRound()] : fields.rounds
        const dates = Object.entries(milestones).filter(([key]) => fields[key + 'Date']).map(([key, title]) => ({title, date: [fields[key + 'Date'], fields[key + 'Time']].filter(Boolean).join(' ')}))
        if (fields.extraDate) dates.push({title: fields.dateTitle || 'Important date', date: fields.extraDate})
        const main = (old.main || sections(fields.title)).map(section => {
            const previous = old.main ? section.sub : []
            let sub = section.sub
            switch (section.code) {
                case 'Overview': sub = fields.overview || ''; break
                case 'Details': sub = fields.description || ''; break
                case 'Eligibility': sub = fields.eligibility || ''; break
                case 'Rounds & Stages': sub = rounds; break
                case 'Prizes': sub = fields.prize ? first(previous, {title: previous[0]?.title || 'Reward', prize: fields.prize}) : []; break
                case 'Contact': sub = fields.contactName || fields.email ? first(previous, {name: fields.contactName, email: fields.email, phoneNo: fields.phone}) : previous; break
                case 'FAQs': sub = fields.question ? first(previous, {question: fields.question, answer: fields.answer}) : []; break
                case 'Dates & Deadlines': sub = [...previous.filter(row => !dates.some(date => date.title === row.title)), ...dates]; break
            }
            return {...section, sub}
        })
        const data = { ...old, title: fields.title.trim(), college: fields.college.trim(), type: fields.type || 'Hackathon', tags: old.tags || [fields.type || 'Hackathon'],
            location: fields.location || [fields.address, fields.city].filter(Boolean).join(', ') || fields.mode, mode: fields.mode, members: max === 1 ? 'Individual' : min + '-' + max + ' members',
            bannerImg: fields.bannerImg || '/images/tech.jpg', logoImg: fields.logoImg, theme: fields.theme ? '#' + fields.theme.replace(/^#/, '') : '#3460ff', main }
        try {
            const {main: unused, ...form} = fields
            save({ ...event, id, owner: user.id, capacity: event?.capacity || 100, min, max, data, form: { ...form, rounds, roundName: '', roundStart: '', roundEnd: '', roundDescription: '' } })
            localStorage.removeItem(draftKey)
            navigate('/event/' + id)
        } catch { setMessage('Event could not be saved. Try a smaller attachment or banner.') }
    }
    const [active, setActive] = useState('Basic')
    const current = bar.find((b) => b.code === active)

    return (
        <div className="flex flex-col items-center z-9999 relative overflow-clip overflow-y-scroll scrollbar-none">

            {/* SECTIONS BAR */}
            <div className='border w-4xl rounded-2xl border-border-10/50 flex items-center bg-muted-bg justify-center p-4 z-99 fixed backdrop-blur-xl h-12'>
                {bar.map((item) => {
                    const isActive = active === item.code
                    return (
                        <div key={item.code} onClick={() => { setActive(item.code); window.scrollTo({ top: 0 }) }}
                            className='relative group cursor-pointer hover:bg-bg transition-all ease-in-out duration-200 p-1.5 px-3 rounded-xl'>
                            <h1 className={`relative cursor-pointer tracking-wide transition-colors text-sm ${isActive ? 'text-accent' : 'text-muted-text'}`}>{item.code}</h1>
                            <div className={`w-full bg-accent h-0.5 rounded-full absolute left-0 -bottom-2 origin-center transition-transform duration-300 ${isActive ? 'scale-x-100' : 'scale-x-0'}`}></div>
                        </div>
                    )
                })}
            </div>

            <div className='relative w-5xl pt-20 pb-20 overflow-clip'>
                <div key={current.code} className='flex flex-col gap-4 py-'>
                    <div className='flex justify-between'>
                        <div>
                            <h1 className='font-bold text-2xl'>{current.head}</h1>
                            <p className='text-sm text-muted-text'>{current.sub}</p>
                        </div>

                        {current.head === 'Rounds' && (
                            <div onClick={addRound} className='rounded-full flex items-center justify-center p-2 gap-2 px-3 cursor-pointer h-8 bg-accent text-bg'>
                                <i className='ph ph-plus text-bg'></i>
                                <p className='text-sm'>Add Rounds</p>
                            </div>
                        )}
                    </div>

                    <div className='px'>
                        <FormContext.Provider value={{ fields, setFields }}><Section item={current} /></FormContext.Provider>
                    </div>
                </div>

                <div className=' bg-bg h-14 fixed w-full z-9999 bottom-0 left-0 flex items-center justify-center'>
                    <div className='flex items-center justify-between gap-3 w-5xl px-4 text-sm'>
                        <button onClick={saveDraft} className="cursor-pointer bg-muted-b border rounded-xl text-accent tracking-tight border-accent/50 p-2 px-4">Save as Draft</button>
                        <p role="status">{message}</p>
                        <button onClick={next} className="cursor-pointer rounded-xl bg-linear-to-tr from-text via-accent text-white tracking-tight border-border-10 p-2 px-4">{active === 'FAQs' ? (event ? 'Save changes' : 'Publish event') : 'Save & next'}</button>
                    </div>
                </div>
            </div>

        </div>
    )
}