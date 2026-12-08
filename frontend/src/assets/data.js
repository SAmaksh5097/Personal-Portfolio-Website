// projects
import propl from '../assets/proplanss.png'
import dailyp from '../assets/dailyplss.png'
import portf from '../assets/portfolioss.png'
import pricepred from '../assets/pricepredss.png'
import rag from '../assets/ragpross.png'
import scrap from '../assets/scrapbookss.png'
import jdfit from '../assets/jdfitss.png'
import automationss from '../assets/automationss.png'
import docuhive from '../assets/docuhive.png'
export const projects = [
    {
        title: 'Personal Portfolio Website',
        description: 'A personal portfolio website built with React and Tailwind CSS',
        image: portf,
        github:'https://github.com/SAmaksh5097/Personal-Portfolio-Website',
        link:'https://samaksh-arzare.vercel.app/',
        skills: ['React', 'Tailwind CSS', 'Framer Motion']
    },
    {
        title: 'DocuHive',
        description: 'A multi-user RAG platform that retrieves relevant information from uploaded documents to generate context-aware answers.',
        image: docuhive,
        github:'https://github.com/SAmaksh5097/DocuHive',
        link: 'https://docuhive.vercel.app/',
        skills:['React','FastAPI','Redis', 'ARQ', 'RAG']
    },
    {
        title: 'JDFit',
        description: 'Full stack AI-powered LaTeX resume tailoring engine to eliminate manual overhead of updating resumes for different JD.',
        image: jdfit,
        github: 'https://github.com/SAmaksh5097/JDFit',
        link:'https://jd-fit.vercel.app/',
        skills: ['PERN Stack', 'Token oriented object notation', 'OpenAI API']
    },
    {
        title:'Train Search Bot',
        description: 'A conversational AI train-search assistant that uses natural-language input, Redis sessions, and Selenium browser automation to find train journeys.',
        image: automationss,
        github:'https://github.com/SAmaksh5097/Train-Search-Automation-Project',
        link:'https://github.com/SAmaksh5097/Train-Search-Automation-Project',
        skills:["Node.js", "Redis", 'Rate limiting', "Selenium WebDriver"]
    },
    {
        title: 'ProPlanner',
        description: 'Full stack project roadmap generator built with React, Node.js, and Google Gemini API',
        image: propl,
        link: 'https://pro-planner-app.vercel.app/',
        github:'https://github.com/SAmaksh5097/ProPlanner-App',
        skills: ['React', 'Node.js', 'Express.js', 'Google Gemini API']


    },
    {
        title: 'PersonalRAG',
        description: 'A personal RAG engine to transform raw text input into an interactive knowledge base.',
        image: rag,
        github:'https://github.com/SAmaksh5097/RAG-Project',
        link: 'https://rag-project-liart.vercel.app/',
        skills: ['React', 'Node.js', 'Express.js', 'MongoDB','RAG']
    },
    {
        title: 'ScrapBook',
        description: 'A PERN-stack digital yearbook that transforms collaborative memories into a dynamic, date-wise editorial timeline.',
        image: scrap,
        github: 'https://github.com/SAmaksh5097/ScrapBook',
        link: 'https://scrap-book-liart.vercel.app/',
        skills: ['React', 'Node.js','Express.js','PostgreSQL']
    },
    {
        title: 'Vehicle Price Prediction & Analytics Platform',
        description:'Platform to predict vehicle prices & get market value insights using ML model, built with Python, Flask.',
        image:pricepred,
        github:'https://github.com/SAmaksh5097/price-prediction-project',
        link: 'https://project-7i3x.onrender.com/',
        skills: ['Python', 'Flask', 'Machine Learning']
    },
    {
        title: 'Daily Planner',
        description: 'A simple daily planner app built with React and Tailwind CSS',
        image: dailyp,
        link: 'https://daily-planner-app-black.vercel.app',
        github:'https://github.com/SAmaksh5097/Daily-Planner-App',
        skills: ['React', 'Tailwind CSS']
    },
]


export const details = [
    {
        key: "Mail",
        value: "samaksharzare.cs2004@gmail.com"
    },
    {
        key: "Address",
        value: "Delhi, India"   
    }
]

export const skillGroups = [
  {
    name: 'Languages',
    skills: [
    {
      name: 'HTML',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',  
    },
    {
      name: 'CSS',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',  
    },
    {
      name: 'JavaScript',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',  
    },
    {
      name: 'TypeScript',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',  
    },
    {
        name: 'Java',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg',
    },
    {
        name: 'C#',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg',
    },
    {
        name: 'Python',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
    },
    ],
  },
  {
    name: 'Frontend',
    skills: [
    {
      name: 'Tailwind CSS',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg',
    },
    {
        name: 'React',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
    },
    ],
  },
  {
    name: 'Backend & Data',
    skills: [
    {
        name: '.NET',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dotnetcore/dotnetcore-original.svg',
    },
    {
        name: 'Node.js',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
    },
    {
        name: 'Express.js',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg',
    },
    {
        name: 'MongoDB',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
    },
    {
        name: 'PostgreSQL',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg',
    },
    ],
  },
  {
    name: 'Tools',
    skills: [
    {
      name: 'Git',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',  
    },
    {
      name: 'Postman',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg',  
    },
    {
      name: 'Selenium',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/selenium/selenium-original.svg',
    },
    ],
  },
]

export const about = "I'm a final year CS undergrad driven by a curiosity for technology 💻 & a desire to solve complex real-world problems 🌍. I have a strong foundation in Data Structures & Algo using JAVA. I specialize in the MERN & PERN stack and developing RAG pipelines to build context aware applications. I am passionate about building clean, performant, and user-friendly applications."

import linkedin from '../assets/icon-linkedin.svg'
import github from '../assets/icon-github.svg'
import codolio from '../assets/icon-codolio.svg'
export const links = [
        {
            name: 'LinkedIn',
            url: 'https://www.linkedin.com/in/samaksh-arzare-925779294',
            icon: linkedin,
        },
        {
            name: 'GitHub',
            url: 'https://github.com/SAmaksh5097',
            icon: github,
        },
        {
            name:'Codolio',
            url:'https://codolio.com/profile/sam_a11',
            icon: codolio,
        },
        {
            name:'Resume',
            url:'https://drive.google.com/file/d/1xr6OnmRv0ObctSzi7PxP8EBs0ps1J7S4/view?usp=drive_link',
            icon: 'https://img.icons8.com/ios-filled/50/000000/resume.png',

        }

    ]
