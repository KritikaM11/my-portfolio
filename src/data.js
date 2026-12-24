import stayscout from './assets/stayscout.webp'
import truelink from './assets/truelink.webp'
import golf from './assets/golf.webp'
import pwcLogo from './assets/logos/pwc.svg'
import bookingLogo from './assets/logos/booking-holdings.svg'
import googleLogo from './assets/logos/google.svg'
import html5 from './assets/skills/icons8-html5-144.png'
import css3 from './assets/skills/icons8-css3-144.png'
import javascript from './assets/skills/icons8-javascript-144.png'
import react from './assets/skills/icons8-react-96.png'
import tailwind from './assets/skills/icons8-tailwind-css-96.png'
import node from './assets/skills/icons8-nodejs-96.png'
import express from './assets/skills/icons8-express-js-80.png'
import mongodb from './assets/skills/icons8-mongodb-96.png'
import mysql from './assets/skills/icons8-mysql-96.png'
import postgres from './assets/skills/postgres.png'
import java from './assets/skills/java.svg'
import bootstrap from './assets/skills/bootstrap.svg'
import postman from './assets/skills/postman.svg'
import socketio from './assets/skills/socketio.svg'
import webrtc from './assets/skills/webrtc.svg'
import gsap from './assets/skills/gsap.svg'
import jwt from './assets/skills/jwt.svg'
import git from './assets/skills/git.png'
import github from './assets/skills/github.png'

export const profile = {
  name: 'Kritika Mittal',
  email: 'kmittal864@gmail.com',
  phone: '+91 9399841295',
  github: 'https://github.com/KritikaM11',
  linkedin: 'https://www.linkedin.com/in/kritika-mittal-232570293/',
  leetcode: 'https://leetcode.com/u/Kritikam11/',
  resume: `${import.meta.env.BASE_URL}Kritika-Mittal-Resume.pdf`,
}

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

export const stats = [
  { value: '500+', label: 'LeetCode problems solved' },
  { value: 'Top 30', label: 'in India, PwC Fiercest Competitor 5.0' },
  { value: 'Top 80', label: 'in India, HackCellence 2026' },
  { value: '8.21', label: 'CGPA, B.Tech in CSE' },
]

// skills: [name, logo, true if the logo is single-colour and must turn white in dark mode]
// Places a skill has been used. Skills and roles below refer to these by key.
export const evidence = {
  truelink: { name: 'TrueLink', href: '#projects' },
  stayscout: { name: 'StayScout', href: '#projects' },
  golfy: { name: 'Golfy', href: '#projects' },
  site: { name: 'This portfolio', href: '#top' },
  club: { name: '8Bit Warriors', href: '#experience' },
  degree: { name: 'B.Tech coursework', href: '#experience' },
  certs: { name: 'Certifications', href: '#experience' },
  leetcode: { name: 'LeetCode', href: '#experience' },
  hackathons: { name: 'Hackathon finals', href: '#achievements' },
}

export const skills = [
  { name: 'React', icon: react, used: [['truelink', '18 reusable components and 5 custom hooks.'], ['club', 'Features for the club’s website.'], ['site', 'Every section you are looking at.']] },
  { name: 'JavaScript', icon: javascript, used: [['truelink', 'Front end and back end.'], ['stayscout', 'Server logic and page interactions.'], ['golfy', 'Scroll animation and cursor effects.']] },
  { name: 'Node.js', icon: node, used: [['truelink', 'API and signaling server.'], ['stayscout', 'MVC server with sessions and validation.'], ['club', 'Back end of the club’s website.']] },
  { name: 'Express', icon: express, mono: true, used: [['truelink', 'REST API with rate limiting.'], ['stayscout', 'Routing, sessions and central error handling.'], ['club', 'REST APIs.']] },
  { name: 'MongoDB', icon: mongodb, used: [['stayscout', 'Date-range queries that catch overlapping bookings.'], ['truelink', 'Users and persistent meeting history.'], ['club', 'Data for the club’s website.']] },
  { name: 'REST APIs', glyph: '{ }', used: [['truelink', 'Authentication and meeting history.'], ['club', 'APIs for the club’s website.'], ['stayscout', 'Razorpay and OpenCage integrations.']] },
  { name: 'WebRTC', icon: webrtc, mono: true, used: [['truelink', 'Peer-to-peer video, screen sharing and live track replacement.']] },
  { name: 'Socket.IO', icon: socketio, mono: true, used: [['truelink', 'SDP and ICE signaling, plus real-time messaging.']] },
  { name: 'Auth & JWT', icon: jwt, mono: true, used: [['truelink', 'JWT sign-in with guest access.'], ['stayscout', 'Passport.js with local and Google sign-in.']] },
  { name: 'HTML5', icon: html5, used: [['stayscout', 'Server-rendered EJS views.'], ['golfy', 'Landing page structure.']] },
  { name: 'CSS3', icon: css3, used: [['truelink', 'The full interface.'], ['golfy', 'Layout and visual effects.'], ['site', 'Themes, layout and animated gradients.']] },
  { name: 'GSAP', icon: gsap, mono: true, used: [['golfy', 'Scroll-driven animations.'], ['site', 'Reveals, stacking projects and the tiles you just clicked.']] },
  { name: 'Bootstrap', icon: bootstrap, used: [['stayscout', 'Responsive page layout.']] },
  { name: 'Tailwind CSS', icon: tailwind, used: [] },
  { name: 'Java', icon: java, used: [['leetcode', '500+ DSA problems solved.'], ['certs', 'DSA in Java from Apna College and Coursera.']] },
  { name: 'DSA', glyph: 'O(n)', used: [['leetcode', '500+ problems, focused on time and space.'], ['hackathons', 'Cleared Google India’s Big Code Round 1.'], ['degree', 'Data structures and algorithms in Java.']] },
  { name: 'OOP', glyph: '::', used: [['degree', 'Object-oriented programming.'], ['certs', 'Java programs from Apna College and Coursera.']] },
  { name: 'SQL', glyph: 'SQL', used: [['degree', 'Database management systems.']] },
  { name: 'MySQL', icon: mysql, mono: true, used: [['degree', 'Database management systems.']] },
  { name: 'PostgreSQL', icon: postgres, used: [] },
  { name: 'DBMS', glyph: 'DB', used: [['degree', 'Database management systems.'], ['stayscout', 'Data modelling for listings and bookings.']] },
  { name: 'Operating Systems', glyph: '>_', used: [['degree', 'Operating systems.']] },
  { name: 'Networks', glyph: 'TCP', used: [['certs', 'Cisco Network Technician Career Path.'], ['truelink', 'Peer-to-peer connections over WebRTC.'], ['degree', 'Computer networks.']] },
  { name: 'Git', icon: git, used: [['club', 'Pull requests and regular code reviews.'], ['site', 'Version control for every project here.']] },
  { name: 'GitHub', icon: github, mono: true, used: [['club', 'Pull requests and regular code reviews.'], ['site', 'Source code for every project here.']] },
  { name: 'Postman', icon: postman, used: [] },
]

// The first role is shown by default.
export const roles = [
  {
    name: 'Full Stack (MERN)',
    pitch: 'I take features from the database to the interface, and ship them live.',
    skills: ['React', 'Node.js', 'Express', 'MongoDB', 'REST APIs', 'JavaScript', 'Socket.IO', 'WebRTC', 'Auth & JWT', 'HTML5', 'CSS3', 'Git', 'GitHub'],
    proof: [['truelink', 'Real-time video calls, front end to back end.'], ['stayscout', 'Bookings, payments, uploads and maps.'], ['club', 'Full-stack work in a team, with code reviews.']],
  },
  {
    name: 'Frontend',
    pitch: 'I build reusable components, and interfaces that feel alive.',
    skills: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap', 'GSAP', 'REST APIs', 'WebRTC', 'Git', 'GitHub'],
    proof: [['truelink', '18 reusable components and 5 custom hooks.'], ['golfy', 'Scroll-driven motion and a custom cursor.'], ['site', 'Responsive, themed and animated from scratch.']],
  },
  {
    name: 'Backend',
    pitch: 'I design APIs with authentication, validation and clean error handling.',
    skills: ['Node.js', 'Express', 'REST APIs', 'MongoDB', 'MySQL', 'PostgreSQL', 'SQL', 'Auth & JWT', 'Socket.IO', 'Postman', 'DBMS', 'Networks', 'Git', 'GitHub'],
    proof: [['stayscout', 'MVC, payments and booking conflict detection.'], ['truelink', 'JWT, rate limiting and a signaling server.'], ['club', 'REST APIs for the club’s website.']],
  },
  {
    name: 'SDE',
    pitch: 'I pair strong computer science fundamentals with projects that run in production.',
    skills: ['Java', 'DSA', 'OOP', 'DBMS', 'Operating Systems', 'Networks', 'SQL', 'JavaScript', 'REST APIs', 'Git', 'GitHub'],
    proof: [['leetcode', '500+ DSA problems solved.'], ['hackathons', 'PwC and HackCellence national finalist.'], ['degree', 'CGPA 8.21 in Computer Science and Engineering.']],
  },
]

export const projects = [
  {
    name: 'TrueLink',
    kind: 'Real-time video conferencing',
    image: truelink,
    summary: 'A full-stack MERN platform for meeting, chatting and collaborating in the browser.',
    points: [
      'Peer-to-peer video over WebRTC, with SDP/ICE signaling through Socket.IO',
      'Screen sharing with dynamic media track replacement',
      '18 reusable React components and 5 custom hooks',
      'JWT sign-in, guest access and saved meeting history',
    ],
    stack: ['React', 'WebRTC', 'Socket.IO', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    live: 'https://truelink-frontend.onrender.com',
    code: 'https://github.com/KritikaM11/TrueLink',
  },
  {
    name: 'StayScout',
    kind: 'Accommodation booking platform',
    image: stayscout,
    summary: 'A full-stack platform, built on MVC, for discovering and booking places to stay.',
    points: [
      'Date-range queries that detect overlapping bookings and prevent conflicts',
      'Razorpay payments and Passport.js authentication',
      'Image uploads with Multer and Cloudinary',
      'Property maps using OpenCage geocoding and Leaflet',
    ],
    stack: ['Node.js', 'Express', 'MongoDB', 'EJS', 'Passport.js', 'Razorpay', 'Cloudinary'],
    live: 'https://stayscout-fdc8.onrender.com',
    code: 'https://github.com/KritikaM11/StayScout',
  },
  {
    name: 'Golfy',
    kind: 'Animated landing page',
    image: golf,
    summary: 'An interactive golf website focused on motion and visual detail.',
    points: [
      'Scroll-driven animations with GSAP ScrollTrigger',
      'Custom cursor with a trailing glow, which you can also see on this site',
      'Full-screen video background',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'GSAP'],
    live: 'https://kritikam11.github.io/golfy/',
    code: 'https://github.com/KritikaM11/golfy',
  },
]

// Items with a `path` get a large card. `from` is where the rank starts counting down.
export const achievements = [
  {
    rank: '30',
    from: 99,
    scope: 'in India',
    title: 'PwC Fiercest Competitor 5.0',
    org: 'PwC',
    logo: pwcLogo,
    colors: ['#fd5108', '#ffaa72'],
    date: '2026',
    text: 'PwC’s cyber and risk hackathon. One of 30 finalists from 26 colleges.',
    path: [
      ['Online assessment', 'Cleared to join PwC’s Advisory Launchpad'],
      ['Advisory Launchpad Program', 'Completed, with certificate'],
      ['Cyberverse Battle Drill', 'Cleared the hackathon’s 60-minute cybersecurity test'],
      ['Finale at PwC, Bengaluru', 'Prototype build, defended before PwC’s team'],
    ],
    link: 'https://drive.google.com/file/d/1n7G5319fk-6KA0R89fVlVBdkBDFQd_Mf/view',
    proof: 'View finale invitation',
  },
  {
    rank: '80',
    from: 40000,
    scope: 'from 40,000+ entrants',
    title: 'HackCellence 2026: The Embark Edition',
    org: 'Booking Holdings',
    logo: bookingLogo,
    colors: ['#00a8e8', '#3f6fd8'],
    date: 'Nov 2026',
    text: 'A national hackathon by the Booking Holdings India Center of Excellence.',
    path: [
      ['Online assessment', 'DSA, coding and aptitude'],
      ['Project round', 'A two-day online build'],
      ['Onsite finale, Bangalore', 'A two-day build with fellow finalists'],
    ],
    link: 'https://drive.google.com/file/d/1XVz9VT0Prpe9IEWmqx-c75XKhSpa_f2e/view',
    proof: 'View certificate',
  },
  {
    rank: 'Top 1,500 in India',
    title: 'The Big Code 2026',
    org: 'Google',
    logo: googleLogo,
    text: 'Cleared Round 1 of Google India’s coding challenge and advanced to Round 2.',
    link: 'https://drive.google.com/file/d/1rZqU9gflsBqrARUqJTve4x9cYgzxtOxB/view',
    proof: 'View result',
  },
  {
    rank: 'State level',
    title: 'Competitive chess',
    org: 'Chess',
    text: 'Selected for the state-level competition two years in a row, and played for my school at the CBSE Chess Tournament.',
  },
]

export const experience = [
  {
    role: 'Full Stack Web Developer',
    org: '8Bit Warriors, college technical club',
    date: 'Jun 2025 – Dec 2025',
    points: [
      'Built full-stack features for the club’s website with React, Node.js, Express and MongoDB, including REST APIs and responsive UI.',
      'Worked with the team through pull requests and regular code reviews.',
    ],
  },
  {
    role: 'B.Tech, Computer Science and Engineering',
    org: 'Lakshmi Narain College of Technology, Bhopal',
    date: 'Sep 2023 – May 2027',
    points: [
      'CGPA: 8.21 / 10',
      'Coursework in data structures and algorithms, OOP, DBMS, operating systems, computer networks and software engineering.',
    ],
  },
]

export const certificates = [
  { title: 'Virtual Internship Program in AI', issuer: 'Cisco Networking Academy & AICTE, 2026', link: 'https://drive.google.com/file/d/1pVYBhzuGpFhMLX-06jUWxwZCYw3NBuLg/view' },
  { title: 'Advisory Launchpad Program', issuer: 'PwC, 2026', link: 'https://drive.google.com/file/d/1DlzRrPtjVQlwDOiBIdFbN4BOLfEXhPH4/view' },
  { title: 'Junior Cybersecurity Analyst Career Path', issuer: 'Cisco Networking Academy', link: 'https://drive.google.com/file/d/1Zxy2V8-O71BzTJ5RuveWF8kdOYGWgvu9/view' },
  { title: 'Network Technician Career Path', issuer: 'Cisco Networking Academy', link: 'https://drive.google.com/file/d/16Yk0WcTxsr--syq5xBMy7hqYnrJAPcMw/view' },
  { title: 'Full-Stack Web Development', issuer: 'Udemy', link: 'https://drive.google.com/file/d/1PhhbKcKOURPHJNbmJHvk7vwaDLi0DXyB/view' },
  { title: 'Data Structures and Algorithms in Java', issuer: 'Apna College', link: 'https://drive.google.com/file/d/1lgjFR1YID_RgZUThwniFvF3DGdZUxopI/view' },
  { title: 'Data Structures & Backend with Java', issuer: 'Coursera', link: 'https://drive.google.com/file/d/1OmTBZDd4IfZBpsylH7yLrXqn9GutjXKT/view' },
]
