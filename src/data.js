export const builders = [
    {
        id: 'riya', name: "Riya Sharma", username: "riya.builds", stats: [5, 3, 2],
        skills: "Product design, Frontend, Figma, React", country: "Delhi, India",
        course: "Interaction Design", college: "School of Design", year: '2027',
        bio: "I sketch confusing campus forms, test simpler versions with classmates, and build the winning flow in React. My latest prototype helps first-year students find their workshop rooms.",
        certificates: [{ title: "Campus Wayfinding Sprint", issuer: "Design Collective", award: "Prototype finalist", date: "Sep 2026" }]
    },
    {
        id: 'arjun', name: "Arjun Mehta", username: "arjun.models", stats: [4, 4, 1],
        skills: "Machine learning, Python, pandas, scikit-learn", country: "Pune, India",
        course: "Computer Science and Engineering", college: "Institute of Engineering", year: '2027',
        bio: "I work with small, noisy datasets. For our last build I trained a Python model to estimate canteen demand and compared its predictions with a week of actual orders.",
        certificates: [{ title: "Forecasting with Small Datasets", issuer: "Campus Data Club", award: "Workshop completion", date: "Aug 2026" }]
    },
    {
        id: 'tara', name: "Tara Shah", username: "tara.codes", stats: [3, 2, 1],
        skills: "Web development, UX, JavaScript, CSS", country: "Bengaluru, India",
        course: "Bachelor of Computer Applications", college: "College of Computer Applications", year: '2028',
        bio: "I build web tools for student clubs. After watching volunteers check people in from a spreadsheet, I made a mobile-friendly roster they could search with one hand.",
        certificates: [{ title: "Campus Tools Showcase", issuer: "Student Web Guild", award: "Audience choice", date: "Oct 2026" }]
    }
]
export function sections(title) {
    return [
        { head: 'Overview', code: 'Overview', sub: 'Bring a fresh idea to ' + title + ' and turn it into a working prototype.' },
        { head: 'Rounds & Stages', code: 'Rounds & Stages', sub: [{ title: 'Prototype sprint', sub: 'Build and present a working demo.', startDate: '12 Dec 26, 09:00 AM IST', endDate: '12 Dec 26, 09:00 PM IST' }] },
        { head: 'Details', code: 'Details', sub: '<p>Build a prototype, share what you learned, and present it to fellow builders.</p>' },
        { head: 'Rewards and Prizes', code: 'Prizes', sub: [{ title: 'Winning build', prize: 'Certificate', description: 'Awarded to the winning entry.' }] },
        { head: 'Eligibility', code: 'Eligibility', sub: 'Open to student builders.' },
        { head: 'Dates & Deadlines', code: 'Dates & Deadlines', sub: [{ title: 'Registration closes', date: '11 Dec 26, 09:00 PM IST' }] },
        { head: 'Sponsors', code: 'Sponsors', sub: [] }, { head: 'Contact the Organisers', code: 'Contact', sub: [] },
        { head: 'Frequently Asked Questions', code: 'FAQs', sub: [{ question: 'Can beginners join?', answer: 'Yes. First-time builders are welcome.' }] }
    ]
}
export const events = ['Clash of Commits', 'Design After Hours', 'Campus Code Sprint'].map((title, i) => ({
    id: 'event-' + i, owner: builders[i].id, capacity: 100, min: i === 1 ? 1 : 2, max: i === 1 ? 1 : 4,
    data: { bannerImg: ['/images/tech.jpg', '/images/design.jpg', '/images/community.jpg'][i], logoImg: '', theme: ['#960D5B', '#395844', '#353c86'][i], title, college: ['Dr. D. Y. Patil Institute of Technology', 'Design Collective', 'Campus Labs'][i], type: 'Hackathons', tags: ['Hackathons', i === 1 ? 'Offline' : 'Online'], location: i === 1 ? 'New Delhi' : 'Online', members: i === 1 ? 'Individual' : '2-4 members', mode: i === 1 ? 'Offline' : 'Online', main: sections(title) }
}))

export const profile = {
    profileImg: 'W.jpg',
    name: 'Yash Singh Bisht',
    username: 'THUNDERBEAST37',
    institute: 'Dr.D.Y.Patil Institute of Technology',
    bio: '',
}

export const data = {
    bannerImg: "banner3.webp",
    "logoImg": "coc.webp",
    "theme": '#960D5B',

    "title": "Vortexa 3.0 12-Hour Hackathon",
    "college": "Dr.D.Y.Patil Institute of Technology, Pimpri, Pune",

    "type": "Compititions",
    "tags": [
        "Compititions",
        "Online"
    ],
    "location": "Dr.D.Y.Patil Institute of Technology, Pimpri, Pune",
    "members": "2-4 members",
    "mode": "Online",

    "main": [
        {
            head: 'Overview',
            code: 'Overview',
            sub: "Build with AI: Code for Communities is a Google Cloud hackathon that brings together developers from across India to build AI-powered solutions for the challenges that matter most, right here at home. Healthcare supply chains. Climate resilience. Food security. Digital public infrastructure. Problems India own cities, states, and communities face every day — and need builders to help solve. This hackathon is built around one theme: solving for India. Solutions designed by Indian developers, for Indian problems, at Indian scale. The in-person Demo Day will happen in October. More details will be shared with shortlisted teams.",
        },
        {
            head: 'Rounds & Stages',
            code: 'Rounds & Stages',
            sub: [
                {
                    "title": "Brief Video",
                    "sub": "Watch the brief video featuring PepsiCo leaders to discover the world of FMCG operations and understand the exciting journey and opportunities that lie ahead. sjahdhj ,sjhdjhsa SJHADJh",
                    "startDate": "10 Oct 26, 09:00 AM IST",
                    "endDate": "11 Oct 26, 09:00 PM IST"
                },
                {
                    "title": "Brief Video",
                    "sub": "Watch the brief video featuring PepsiCo leaders to discover the world of FMCG operations and understand the exciting journey and opportunities that lie ahead. sjahdhj ,sjhdjhsa SJHADJh",
                    "startDate": "10 Oct 26, 09:00 AM IST",
                    "endDate": "11 Oct 26, 09:00 PM IST"
                },
                {
                    "title": "Brief Video",
                    "sub": "Watch the brief video featuring PepsiCo leaders to discover the world of FMCG operations and understand the exciting journey and opportunities that lie ahead. sjahdhj ,sjhdjhsa SJHADJh",
                    "startDate": "10 Oct 26, 09:00 AM IST",
                    "endDate": "11 Oct 26, 09:00 PM IST"
                },

            ]
        },
        {
            head: 'Details',
            code: 'Details',
            sub: `
      <p>Vortexa 3.0 Is a 12-Hour Offline Hackathon Bringing Together Students, Developers, Innovators, and Problem-Solvers to Build Technology-Driven Solutions to Real-World Challenges.</p>
      
      <p>Hosted at <strong>Dr. D. Y. Patil Institute of Technology, Pimpri, Pune</strong>, Vortexa Is Designed for Teams Who Want to Turn Ideas Into Working Prototypes Within a High-Energy 12-Hour Build Challenge.</p>
      
      <p>Whether You're Into Ai/ml, Web Development, App Development, Data Science, Automation, or Emerging Technologies, Vortexa Gives You the Opportunity to Build, Collaborate, Compete, and Showcase Your Skills.</p>
      
      <p><strong>Why Vortexa?</strong></p>
      <ul>
        <li>12 Hours of Intense Building and Problem-Solving</li>
        <li>Real-World Problem Statements</li>
        <li>Team-Based Innovation</li>
        <li>Mentorship and Interaction with Fellow Builders</li>
        <li>Evaluation by Judges</li>
        <li>Opportunity to Showcase Your Project</li>
        <li>Certificates and Prizes for Winning Teams</li>
        <li>An On-Campus Hackathon Experience at Dit Pimpri</li>
      </ul>
      
      <p><strong>Event Details</strong></p>
      <p><strong>Venue:</strong> Dr. D. Y. Patil Institute of Technology, Pimpri, Pune</p>
      <p><strong>Event Dates:</strong> 11–12 October 2026</p>
      <p><strong>Hackathon Duration:</strong> 12 Hours</p>
      <p><strong>Team Size:</strong> 2–4 Members</p>
      <p><strong>Prize Pool:</strong> up to ₹75,000*</p>
      <p><strong>Mode:</strong> Offline</p>
      `
        },
        {
            head: 'Rewards and Prizes',
            code: 'Prizes',
            sub: [
                { "title": "First Runner Up", "prize": "$5,000", "description": "Top 3 teams will be awarded prizes as per the ranking." },
                { "title": "Second Runner Up", "prize": "$2,500", "description": "Top 3 teams will be awarded prizes as per the ranking." },
                { "title": "Third Runner Up", "prize": "$1,000", "description": "Top 3 teams will be awarded prizes as per the ranking." },
                { "title": "Participation", "prize": "Certificate", "description": "All Participants" },
            ]
        },
        {
            head: 'Eligibility',
            code: 'Eligibility',
            sub: ''
        },
        {
            head: 'Dates & Deadlines',
            code: 'Dates & Deadlines',
            sub: [
                { "title": "Registration Deadline", "date": "08 Oct 26, 12:00 AM" },
                { "title": "Registration Deadline", "date": "08 Oct 26, 12:00 AM" },
                { "title": "Registration Deadline Deadline", "date": "08 Oct 26, 12:00 AM" },
            ]
        },
        {
            head: 'Sponsors',
            code: 'Sponsors',
            sub: [
                { img: 's1.png', "title": "Registration Deadline" },
                { img: 's2.jpeg', "title": "Registration Deadline" },
                { img: 's3.jpeg', "title": "Registration Deadline" },
                { img: 's4.png', "title": "Registration Deadline" },
                { img: 's5.png', "title": "Registration Deadline" },
            ]
        },
        {
            head: 'Contact the Organisers',
            code: 'Contact',
            sub: [
                { "name": "Yash Singh Bisht", "email": "Yashbisht0007@gmail.com", "phoneNo": "8076541734" },
                { "name": "Yash Singh Bisht", "email": "Yashbisht0007@gmail.com", "phoneNo": "8076541734" },
                { "name": "Yash Singh Bisht", "email": "Yashbisht0007@gmail.com", "phoneNo": "8076541734" },
            ]
        },
        {
            head: 'Frequently Asked Questions',
            code: 'FAQs',
            sub: [
                {
                    "question": "How can I participate in this competition?",
                    "answer": "This platform provides simple and useful tools to help users manage their work efficiently."
                },
                {
                    "question": "How do I create an account?",
                    "answer": "Click on the Sign Up button, enter your details, and follow the instructions to create your account. Click on the Sign Up button, enter your details, and follow the instructions to create your account. Click on the Sign Up button, enter your details, and follow the instructions to create your account."
                },
                {
                    "question": "Is the platform free to use?",
                    "answer": "Yes, you can use the basic features for free."
                },
                {
                    "question": "Can I access it on mobile devices?",
                    "answer": "Yes, the platform is designed to work smoothly on mobile phones, tablets, and desktops."
                },
                {
                    "question": "How can I contact support?",
                    "answer": "You can contact our support team through the Contact Us section or available support channels."
                },
                {
                    "question": "Is my information secure?",
                    "answer": "Yes, we take reasonable security measures to protect your information and keep your data safe."
                }
            ]
        }
    ],
}


const listings = [
    {
      id: 1,
      title: 'Vortexa 3.0 12-Hour Hackathon',
      org: 'Dr. D.Y. Patil Institute of Technology, Pune',
      type: 'Hackathon',
      mode: 'Offline',
      team: '2-4 members',
      prize: '₹75,000',
      deadline: '08 Oct 26',
      theme: '#960D5B',
      tags: ['AI/ML', 'Web', 'App'],
    },
    {
      id: 2,
      title: 'Build with AI: Code for Communities',
      org: 'Google Cloud India',
      type: 'Hackathon',
      mode: 'Online',
      team: '1-4 members',
      prize: '₹5,00,000',
      deadline: '25 Oct 26',
      theme: '#1D4ED8',
      tags: ['GenAI', 'Cloud', 'Social Good'],
    },
    {
      id: 3,
      title: 'CodeSprint Coding Championship',
      org: 'IIT Delhi Tech Fest',
      type: 'Competition',
      mode: 'Hybrid',
      team: 'Individual',
      prize: '₹1,00,000',
      deadline: '30 Oct 26',
      theme: '#047857',
      tags: ['DSA', 'Competitive Programming'],
    },
    {
      id: 4,
      title: 'UI/UX Design Showdown',
      org: 'Design Club, GGSIPU',
      type: 'Competition',
      mode: 'Online',
      team: '1-2 Memebers',
      prize: '₹25,000',
      deadline: '15 Nov 26',
      theme: '#B45309',
      tags: ['Figma', 'Product Design'],
    },
]
const community = [
    {
      img: 'e1.png',
      title: 'DeFi Security Summit 2026',
      location: 'Mumbai, India',
      disc: 'DeFi Security Summit brings together security researchers, developers, and protocol builders to share knowledge and make decentralized finance safer. DeFi Security Summit',
      date: 'Nov 3-6, 2026'
    },
    {
      img: 'e2.png',
      title: 'Devcon 8',
      location: 'Jio World Centre, Mumbai, India',
      disc: 'Devcon is an annual global event organized by the Ethereum Foundation; a space to dive into open-source technology, meet the communities behind it, and explore the ideas defining the future of open technology.',
      date: 'Nov 1-2, 2026'
    },

]
export const extraEvents = [...listings, ...community,
    { title: 'Metro Mobility Lab', org: 'Transit Design Circle', mode: 'Hybrid', team: '2-4 members', tags: ['Transit', 'Mapping'], disc: 'Map a difficult interchange and prototype a clearer journey for commuters.', img: 'banner2.webp', date: '19 Dec 26' },
    { title: 'Accessible Web Jam', org: 'Inclusive Design Club', mode: 'Online', tags: ['Accessibility', 'Frontend'], disc: 'Improve keyboard navigation for a campus service and test it with fellow builders.', img: 'images/design.jpg', date: '20 Dec 26' },
    { title: 'Campus Sound Lab', org: 'Creative Coding Society', mode: 'Offline', team: '1-3 members', tags: ['Music', 'Creative coding'], disc: 'Build a browser instrument and perform a short live demo.', img: 'banner.webp', date: '22 Dec 26' },
].map((item, i) => {
    const id = item.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '')
    const members = item.team || 'Individual'
    const sizes = members.match(/\d+/g)?.map(Number) || [1]
    const main = sections(item.title).map(section => {
        if (section.code === 'Overview') return { ...section, sub: item.disc || item.title + ' brings together students interested in ' + item.tags.join(', ') + '.' }
        if (section.code === 'Prizes' && item.prize) return { ...section, sub: [{ title: 'Prize pool', prize: item.prize }] }
        if (section.code === 'Dates & Deadlines') return { ...section, sub: [{ title: item.deadline ? 'Registration closes' : 'Event date', date: item.deadline || item.date }] }
        if (section.code === 'Rounds & Stages') return { ...section, sub: [] }
        return section
    })
    return { id, owner: builders[i % builders.length].id, capacity: 100, min: sizes[0], max: sizes.at(-1),
        data: i === 0 ? { ...data, bannerImg: '/' + data.bannerImg, logoImg: '/' + data.logoImg, listing: item } :
            { title: item.title, main, college: item.org || item.location, type: item.type || (item.location ? 'Conference' : 'Hackathon'), location: item.location || item.org,
              members, mode: item.mode || 'Offline', tags: item.tags || ['Conference'], theme: item.theme || '#3460ff',
              bannerImg: '/' + (item.img || ['banner.webp', 'banner2.webp', 'images/tech.jpg', 'images/design.jpg'][i % 4]), date: item.deadline || item.date } }
})
builders.push(
    {
        id: 'mira', name: "Mira Kapoor", username: "mira.kapoor", stats: [10, 153, 6],
        skills: "Product design, User research, Prototyping", country: "Ahmedabad, India",
        course: "Communication Design", college: "School of Visual Arts", year: '2027',
        bio: "My sketchbook usually starts with a conversation. I interviewed student volunteers about missed handovers and turned their notes into a shift planner with a reusable component kit.",
        certificates: [{ title: "Student Design Review", issuer: "Interaction Lab", award: "Jury selection", date: "Feb 2026" }]
    },
    {
        id: 'kabir', name: "Kabir Sethi", username: "kabir.a11y", stats: [7, 8, 2],
        skills: "Accessibility, React, Semantic HTML, Keyboard testing", country: "Chandigarh, India",
        course: "Information Technology", college: "College of Engineering", year: '2028',
        bio: "I test interfaces with a keyboard before reaching for the mouse. My current React project fixes focus order and error messages in a student registration form.",
        certificates: [{ title: "Keyboard Navigation Clinic", issuer: "Inclusive Web Circle", award: "Peer mentor", date: "Nov 2026" }]
    },
    {
        id: 'meera', name: "Meera Nair", username: "meera.maps", stats: [6, 5, 3],
        skills: "Data visualization, GIS, QGIS, Cartography", country: "Kochi, India",
        course: "Geoinformatics", college: "School of Earth Sciences", year: '2027',
        bio: "I turn field observations into interactive maps. For a campus mobility study, I mapped shaded walking routes and compared them with the shortest paths between buildings.",
        certificates: [{ title: "Campus Mobility Mapping Challenge", issuer: "Student Cartography Club", award: "Map gallery selection", date: "Jul 2026" }]
    }
)

const organizerListings = [
    { id: 'night-shift', title: 'Night Shift Web Hack', type: 'Hackathon', mode: 'Online', day: 12, seats: 80, max: 4, banner: '/images/tech.jpg', topic: 'Web development', brief: 'Build a tool that helps students find a study partner after class. Submit a working link and walk through one real use case.' },
    { id: 'poster-room', title: 'The Poster Room', type: 'Competition', mode: 'Offline', day: 14, seats: 40, max: 1, banner: '/images/design.jpg', topic: 'Graphic design', brief: 'Design a campus gig poster from a surprise brief. Bring a laptop and present your type, colour and layout choices at the pin-up review.' },
    { id: 'route-lab', title: 'Delhi Route Lab', type: 'Workshop', mode: 'Hybrid', day: 16, seats: 36, max: 2, banner: '/images/community.jpg', topic: 'Maps', brief: 'Turn a small metro network into a route planner. Use station and interchange data to compare two journeys across Delhi.' },
    { id: 'bug-relay', title: 'Bug Relay', type: 'Competition', mode: 'Online', day: 18, seats: 60, max: 2, banner: '/banner2.webp', topic: 'Software testing', brief: 'Trace three failures in a student-built web app. Submit a fix and a regression test for each issue before the final review.' },
    { id: 'pitch-break', title: 'Pitch Break', type: 'Ideathon', mode: 'Offline', day: 20, seats: 48, max: 3, banner: '/banner.webp', topic: 'Product thinking', brief: 'Pick one problem from campus life, interview a potential user and pitch your idea in three minutes. A sketch or clickable mockup is enough.' },
    { id: 'react-studio', title: 'React Studio Saturday', type: 'Workshop', mode: 'Online', day: 26, seats: 50, max: 1, banner: '/banner3.webp', topic: 'React', brief: 'Bring a static interface and turn it into a working React screen. Practice state, form validation and component boundaries in a guided build.' },
]

export const organizerEvents = organizerListings.map(item => {
    const date = item.day + ' Dec 2026'
    const deadline = (item.day - 1) + ' Dec 2026'
    const content = {
        Overview: item.brief,
        Details: '<p>' + item.brief + '</p>',
        'Rounds & Stages': [{ title: item.title, sub: item.brief, startDate: date + ', 10:00 AM IST', endDate: date + ', 02:00 PM IST' }],
        'Dates & Deadlines': [{ title: 'Registration closes', date: deadline }, { title: 'Event opens', date }],
        Prizes: [{ title: 'Participation', prize: 'Certificate', description: 'For participants who complete the session.' }],
        Contact: [{ name: 'Yash Singh Bisht' }],
    }
    return {
        id: 'yash-' + item.id, owner: 'local-builder', capacity: item.seats, min: 1, max: item.max,
        data: {
            title: item.title, college: 'Yash Singh Bisht', type: item.type, mode: item.mode,
            location: item.mode === 'Online' ? 'Online' : 'Janakpuri, New Delhi', members: item.max === 1 ? 'Individual' : '1-' + item.max + ' members',
            tags: [item.type, item.topic], bannerImg: item.banner, theme: '#3460ff',
            main: sections(item.title).map(section => ({ ...section, sub: content[section.code] ?? section.sub })),
        },
    }
})
