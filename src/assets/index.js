import as1 from './as1.webp';
import as2 from './as2.webp';
import as3 from './as3.webp';
import as4 from './as4.webp';
import as5 from './as5.webp';
import bm1 from './bm1.webp';
import bm2 from './bm2.webp';
import bm3 from './bm3.webp';
import bm4 from './bm4.webp';
import bm5 from './bm5.webp';
import bm6 from './bm6.webp';
import bm7 from './bm7.webp';
import csr1 from './csr1.webp';
import csr2 from './csr2.webp';
import csr3 from './csr3.webp';
import csr4 from './csr4.webp';
import csr5 from './csr5.webp';
import ff1 from './ff1.webp';
import ff2 from './ff2.webp';
import ff3 from './ff3.webp';
import ff4 from './ff4.webp';
import ff5 from './ff5.webp';
import ff6 from './ff6.webp';
import ff7 from './ff7.webp';
import ff8 from './ff8.webp';
import lc1 from './lc1.webp';
import lc2 from './lc2.webp';
import lc3 from './lc3.webp';
import lc4 from './lc4.webp';
import lc5 from './lc5.webp';
import lc6 from './lc6.webp';
import lc7 from './lc7.webp';
import nb1 from './nb1.webp';
import nb2 from './nb2.webp';
import nb3 from './nb3.webp';
import nb4 from './nb4.webp';
import nb5 from './nb5.webp';
import nb6 from './nb6.webp';
import ns1 from './ns1.webp';
import ns2 from './ns2.webp';
import ns3 from './ns3.webp';
import ns4 from './ns4.webp';
import ns5 from './ns5.webp';
import ssf1 from './ssf1.webp';
import ssf2 from './ssf2.webp';
import ssf3 from './ssf3.webp';
import ssf4 from './ssf4.webp';
import ssf5 from './ssf5.webp';
import tios1 from './tios1.webp';
import tios2 from './tios2.webp';
import tios3 from './tios3.webp';
import tios4 from './tios4.webp';
import vt1 from './vt1.webp';
import vt2 from './vt2.webp';
import vt3 from './vt3.webp';
import vt4 from './vt4.webp';


// ---------------------------------------------------------------------------
// Fields:
//   status      : 'live' | 'dev' | 'offline' | 'preview' | 'local' | 'archived'  (badge on card)
//   category    : small label on card
//   img         : [] screenshots (upar import karke daalna). Khali ho toh placeholder dikhega
//   logo        : (optional) apna logo import karke daalo -> favicon ki jagah wahi dikhega
//   logoDomain  : (optional) is domain ka favicon auto logo ban jayega
//   note        : (optional) detail page pe info box
// Naye/recent projects sabse upar, purane neeche.
// ---------------------------------------------------------------------------
const projectData = [
    {
        id: 'careerMatching',
        name: 'Career Matching Platform',
        status: 'dev',
        category: 'Final Year Major Project',
        description: 'AI-powered career and job matching platform built on a multi-agent AI framework. Reads resumes and job descriptions, matches applicants with the right tech roles and gives feedback to both sides. Final-year college major project, currently under development.',
        img: [],
        logo: null,
        logoDomain: null,
        links: {
            github: 'https://github.com/Rizwan-Khan-10/Career-Matching-Platform',
            liveUrl: null,
        },
        note: 'Currently under development and not deployed yet.',
        techStack: {
            frontend: ['Next.js'],
            backend: ['NestJS', 'Python', 'FastAPI'],
            db: ['PostgreSQL', 'Redis'],
            library: ['Redis Streams', 'BullMQ', 'WebSocket', 'Cloudinary', 'Resend', 'Nodemailer'],
            tools: ['Monorepo', 'Microservices', 'Docker (planned)', 'Nginx (planned)', 'Git', 'GitHub']
        },
        features: [
            'Multi-agent AI framework: separate agents for resume extraction, job description extraction, matching, feedback and a guidance chatbot',
            'Microservice architecture (8 services + 5 agents) in a single monorepo',
            'Three roles: applicant, company and admin',
            'Resume upload with automatic data extraction; applicants confirm their details before matching',
            'Resume is shared with a company only after the applicant approves',
            'Feedback for shortlisted and rejected candidates (missing skills, resume mistakes, next steps)',
            'Real-time in-app notifications over WebSocket; emails only for key events',
            'College mode (admin registers students and companies) and open mode (self-registration)',
            'Built as a team of 4'
        ],
    },
    {
        id: 'digiDukaan',
        name: 'DigiDukaan',
        status: 'archived',
        category: 'College Project',
        description: 'MERN stack e-commerce platform with two things in one: a location-based store for local shops and a separate marketplace where people can sell their old and used items. Developed as a college mini project.',
        img: [],
        logo: null,
        logoDomain: null,
        links: {
            github: 'https://github.com/Rizwan-Khan-10/DigiDukaan',
            liveUrl: null,
        },
        note: 'This is an older project (built about a year ago). The live demo has been taken down because the backend is no longer maintained. The source code is on GitHub.',
        techStack: {
            frontend: ['React'],
            backend: ['Node.js', 'Express.js'],
            db: 'MongoDB',
            library: ['Cashfree Payments'],
            tools: ['Vercel', 'Render', 'Git', 'GitHub']
        },
        features: [
            'Location-based shopping: products from nearby local shops',
            'Separate marketplace to sell old and used items',
            'Local users can sell their own items as well',
            'Online payments with Cashfree',
            'Full MERN stack with separate frontend and backend deployments'
        ],
    },
    {
        id: 'csrEyeHospital',
        name: 'CSR Eye Hospital',
        status: 'preview',
        category: 'Freelance',
        description: 'Website for CSR Eye Hospital, an NABH-accredited eye hospital in Jubilee Hills, Hyderabad. Recent freelance project: frontend development and UI improvements across the treatment, about, contact and patient-information pages.',
        img: [csr1, csr2, csr3, csr4, csr5],
        logo: null,
        logoDomain: 'csr-eye-hospital-zeta.vercel.app',
        links: {
            github: null,
            liveUrl: 'https://csr-eye-hospital-zeta.vercel.app/',
        },
        note: 'This is the preview deployment. The site will move to the hospital\'s own domain once it goes live.',
        techStack: {
            frontend: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
            library: ['lucide-react', 'react-icons', 'sharp'],
            tools: ['Vercel', 'Git', 'GitHub']
        },
        features: [
            '14+ treatment pages (LASIK, SMILE, cataract, retina and more) built from one shared template',
            'Appointment and contact pages with treatment selection',
            'Patient information pages: cashless insurance, subsidised care, what to expect, camp referrals',
            'Legal pages: privacy policy, terms, cookie policy and disclaimer',
            'SEO-ready with metadata, sitemap and redirects',
            'Accessibility focused, fully responsive design'
        ],
    },
    {
        id: 'nsInc',
        name: 'NS INC Exports',
        status: 'live',
        category: 'Honesty Softwares',
        description: 'Frontend-only website for NS INC Exports, an exporter of spices, kitchen items and cutlery. Developed under Honesty Software.',
        img: [ns1, ns2, ns3, ns4, ns5],
        logo: null,
        logoDomain: 'nsinc.co.in',
        links: {
            github: null,
            liveUrl: 'https://www.nsinc.co.in/',
        },
        techStack: {
            frontend: ['React', 'Tailwind CSS', 'Motion'],
        },
        features: [
            'Presents the company and its product categories',
            'Smooth scroll animations',
            'Fully responsive design for mobile and desktop'
        ],
    },
    {
        id: 'lakhdarCouture',
        name: 'Lakhdar Couture',
        status: 'offline',
        category: 'Honesty Softwares',
        description: 'Frontend-only e-commerce website for the fashion brand Lakhdar Couture. Developed under Honesty Software.',
        img: [lc1, lc2, lc3, lc4, lc5, lc6, lc7],
        logo: null,
        logoDomain: null,
        links: {
            github: null,
            liveUrl: null,
        },
        note: 'This site is currently unavailable because the client\'s VPS hosting was not renewed.',
        techStack: {
            frontend: ['React', 'Tailwind CSS', 'Motion'],
        },
        features: [
            'E-commerce storefront frontend',
            'Smooth animations',
            'Fully responsive design for mobile and desktop'
        ],
    },
    {
        id: 'tios',
        name: 'TIOS Education',
        status: 'live',
        category: 'Honesty Softwares',
        description: 'Frontend-only website for Technical Institute Of Science (TIOS), an education and technical training provider. Developed under Honesty Software.',
        img: [tios1, tios2, tios3, tios4],
        logo: null,
        logoDomain: 'tioseducation.in',
        links: {
            github: null,
            liveUrl: 'https://www.tioseducation.in/',
        },
        techStack: {
            frontend: ['React', 'Tailwind CSS', 'Motion'],
        },
        features: [
            'Presents the institute and its education and training offerings',
            'Smooth scroll animations',
            'Fully responsive design for mobile and desktop'
        ],
    },
    {
        id: 'vidyaTutorials',
        name: 'Vidya Tutorials',
        status: 'live',
        category: 'Honesty Softwares',
        description: 'Frontend-only website for Vidya Tutorials, an education brand. Developed under Honesty Software.',
        img: [vt1, vt2, vt3, vt4],
        logo: null,
        logoDomain: 'vidyatutorials.com',
        links: {
            github: null,
            liveUrl: 'https://www.vidyatutorials.com/',
        },
        techStack: {
            frontend: ['React', 'Tailwind CSS', 'Motion'],
        },
        features: [
            'Presents the tutorials and education offerings',
            'Smooth scroll animations',
            'Fully responsive design for mobile and desktop'
        ],
    },
    {
        id: 'samajSevak',
        name: 'Samajsevak Foundation',
        status: 'live',
        category: 'Honesty Softwares',
        description: 'Frontend-only website for Samaj Sevak Foundation, a Mumbai-based NGO working on education, health and worker rights. Showcases the foundation\'s work and donation details. Developed under Honesty Software.',
        img: [ssf1, ssf2, ssf3, ssf4, ssf5],
        logo: null,
        logoDomain: 'samajsevakfoundation.vercel.app',
        links: {
            github: null,
            liveUrl: 'https://samajsevakfoundation.vercel.app/',
        },
        techStack: {
            frontend: ['React', 'Tailwind CSS', 'Motion'],
            tools: ['Vercel']
        },
        features: [
            'Static NGO portfolio showing the foundation\'s work',
            'Donation page with bank account details',
            'Smooth scroll animations',
            'Fully responsive design for mobile and desktop'
        ],
    },
    // ----------------------------- Older projects -----------------------------
    {
        id: 'alSana',
        name: 'Al Sana Trading East',
        status: 'live',
        category: 'Honesty Softwares',
        description: 'My first freelance project: a full-stack website for Al Sana Trading East with a React frontend and a Node.js, Express and MongoDB backend, including authentication and image uploads.',
        img: [as1, as2, as3, as4, as5],
        logo: null,
        logoDomain: 'al-sana-trading-east.vercel.app',
        links: {
            github: null,
            liveUrl: 'https://al-sana-trading-east.vercel.app/',
        },
        techStack: {
            frontend: ['React', 'Tailwind CSS'],
            backend: ['Node.js', 'Express.js'],
            db: 'MongoDB Atlas',
            library: ['Cloudinary', 'JWT', 'Multer'],
            tools: ['VS Code', 'Git', 'GitHub']
        },
        features: [
            'JWT based authentication',
            'Image uploads with Multer and Cloudinary',
            'MongoDB Atlas for data storage',
            'Fully responsive design'
        ],
    },
    {
        id: 'bunkMate',
        name: 'BunkMate',
        status: 'live',
        category: 'Personal Project',
        description: 'A lightweight attendance tracking web app that helps students manage and monitor their class attendance effortlessly. Track attendance, plan bunks smartly, and ensure you meet the minimum attendance requirements.',
        img: [bm1, bm2, bm3, bm4, bm5, bm6, bm7],
        logo: null,
        logoDomain: 'bunk-mate.vercel.app',
        links: {
            github: 'https://github.com/Rizwan-Khan-10/BunkMate',
            liveUrl: 'https://bunk-mate.vercel.app',
        },
        techStack: {
            frontend: ['React', 'Tailwind CSS'],
            backend: [],
            db: 'localStorage',
            library: ['react-calendar', 'react-icons'],
            tools: ['VS Code', 'Git', 'GitHub']
        },
        features: [
            'Add subjects with name and shortcode',
            'Create weekly timetable and adjust for specific days',
            'Mark daily attendance automatically per schedule',
            'Live stats per subject and overall',
            'Predict impact of future bunks',
            'Monthly attendance breakdown with visual calendar',
            'Light/Dark mode for better usability',
            'Fully responsive design for mobile and desktop'
        ],
    },
    {
        id: 'fileFlow',
        name: 'File Flow',
        status: 'local',
        category: 'College Project',
        description: 'A fully responsive, real-time file and text sharing web application that allows users to securely share data within private rooms using AES-256-CBC encryption. Features include chat, room customization, access control, and light/dark mode.',
        img: [ff1, ff2, ff3, ff4, ff5, ff6, ff7, ff8],
        logo: null,
        logoDomain: null,
        links: {
            github: 'https://github.com/zaid9866/fileflow',
            liveUrl: null,
        },
        techStack: {
            frontend: ['HTML', 'CSS', 'JavaScript'],
            backend: ['Python', 'FastAPI'],
            db: 'PostgreSQL',
            library: ['AES-256-CBC Encryption', 'SQLAlchemy', 'Cloudinary', 'Google Auth', 'JQuery', 'Google Fonts', 'Font Awesome', 'webscoket'],
            tools: ['Vs Code', 'Git', 'GitHub']
        },
        features: [
            'Secure Room-Based Sharing with AES-256-CBC encryption',
            'Create private rooms with unique encryption keys',
            'Real-time file and text sharing',
            'Auto-delete on room close',
            'Download shared text as a file',
            'Room customization: change username, view participants, set closing time, block/remove guests, custom room code',
            'Real-time chat with smooth UI',
            'Light/Dark mode for better usability',
            'Fully responsive design'
        ],
    },
    {
        id: 'nobleNews',
        name: 'The Noble News',
        status: 'local',
        category: 'College Project',
        description: 'A dynamic and responsive news website that fetches real-time news using NewsAPI. Offers news in multiple categories, languages, and countries. Users can save news, comment, like/dislike comments, and share articles across social media platforms.',
        img: [nb1, nb2, nb3, nb4, nb5, nb6],
        logo: null,
        logoDomain: null,
        links: {
            github: 'https://github.com/Rizwan-Khan-10/The-Noble-News',
            liveUrl: null,
        },
        techStack: {
            frontend: ['HTML', 'CSS', 'JS'],
            backend: ['Java', 'Java Servlet'],
            db: 'MySql',
            library: ['JDBC', 'Apache Tomcat', 'gson', 'Font Awesome', 'Google Fonts'],
            tools: ['Apache NetBeans', 'News Api', 'Git', 'GitHub']
        },
        features: [
            'Fetches news from NewsAPI (Runs on localhost due to paid API)',
            'News available in different categories (Technology, Sports, Business, etc.)',
            'View news from a specific date',
            'Supports three Indian languages – Hindi, English, Marathi',
            'News can be saved with date & history',
            'Share news directly on WhatsApp, Facebook, Twitter',
            'Copy link option for easy sharing',
            'Comment system (Users can like/dislike comments)',
            'View news from different countries',
            'Night mode for better reading experience',
            'Fully responsive for mobile & desktop',
            'Filter news by date, language, and country'
        ]
    },
];

export default projectData;
