import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Achievements from './components/Achievements';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { Analytics } from "@vercel/analytics/react";
 
const personalData = {
  name: "Yash Sabne",
  title: "Passionate Software Developer",
  about: "I am a 4rd-year Electronics and Communication Engineering student in my 7th semester. I enjoy building projects using the MERN stack, exploring new technologies, and solving challenging problems. I am constantly learning and passionate about creating efficient and user-friendly software.",
  email: "yashsabne39@gmail.com",
  image:"https://github.com/yashsabne/portfolio/blob/main/Screenshot%202025-09-11%20192332.png?raw=true",
  phone: "+91 72764 62261",
  location: "Surat, India",
  social: {
    github: "https://github.com/yashsabne",
    linkedin: "https://www.linkedin.com/in/yash-sabne-77239b287/",
  }
};

export const achievementsData = [
  {
    id: 1,
    title: "Technical Executive, Mindbend",
    organization: "SVNIT",
    description:
      "Organized and coordinated Gujarat's largest techno-managerial fest with 10,000+ participants.",
  },
  {
    id: 2,
    title: "400+ LeetCode Problems",
    organization: "LeetCode",
    description:
      "Solved 400+ problems across Java, MySQL and JavaScript, building strong problem-solving and DSA skills.",
  },
  {
    id: 3,
    title: "GWOC",
    organization: "SVNIT",
    description:
      "Built a full e-commerce application within a 12-day deadline in a college-organized competition.",
  },
  {
    id: 4,
    title: "Database Management Systems",
    organization: "NPTEL · IIT Kharagpur",
    description: "Completed the DBMS course offered by IIT Kharagpur.",
  },
  {
    id: 5,
    title: "YOLO & Pull Shark Badges",
    organization: "GitHub",
    description:
      "Earned for consistent development activity and contributions across multiple software projects.",
  },
];

 

export const educationData = [
  {
    id: 1,
    degree: "B.Tech in Electronics and Communication Engineering",
    institution: "S.V. National Institute of Technology, Surat",
    year: "July 2023 – May 2027",
    description: "Currently in 4rd year, 7th semester. Learning software development, data structures, algorithms, and web technologies."
  },
  {
    id: 2,
    degree: "Higher Secondary Education (HSC)",
    institution: "Venkatesh Junior College, Gangakhed, Maharashtra",
    year: "July 2022 – May 2023",
    description: "Completed Higher Secondary with focus on Science and Mathematics."
  },
  {
    id: 3,
    degree: "Certifications & Courses",
    institution: "NPTEL / Online Courses",
    year: "2025(july)  – 2025(sept) ",
    description: "Completed NPTEL DBMS course and actively participated in hackathons, tech talks, and developer meetups."
  },
];


const projectsData = [
  {
    id: 1,
    title: "RentSmart v2",
    description: "An AI-powered real estate platform re-architected into a 7-service microservices architecture. Features an AI-powered Property Intelligence System for listing evaluation and feedback, a RAG-based chatbot, personalized property recommendations, MongoDB Atlas Search, secure authentication, Redis caching, and real-time Socket.IO messaging. Automated CI/CD using GitHub Actions and Docker, with load testing at 500 concurrent VUs, processing 41K+ requests with a 99.63% success rate.",
    technologies: [
      "React", "Node.js", "Express", "MongoDB",
      "Redis", "Socket.IO", "Docker", "LLMs",
      "RAG", "Generative AI", "GitHub Actions"
    ],
    image: "https://github.com/yashsabne/rentsmart_v2/blob/main/showcase/home.png?raw=true",
    liveUrl: "https://rentsmart.fun",
    githubUrl: "https://github.com/yashsabne/rentsmart_v2"
  },
  {
    id: 5,
    title: "Detection of Schizophrenia Using EEG Signals",
    description: "A final-year machine learning research project focused on schizophrenia classification using multichannel EEG time-series data across Moscow, Poland, and Kaggle datasets. Implements digital signal preprocessing, Multivariate Variational Mode Decomposition (MVMD), Hjorth-based feature extraction, and MLP-based classification. Evaluates model performance through segment-wise and patient-wise cross-validation, statistical analysis, confusion matrices, and ROC-AUC.",
    technologies: [
      "Python", "NumPy", "Pandas", "SciPy",
      "Scikit-learn", "TensorFlow", "Keras",
      "Matplotlib", "MVMD", "Signal Processing",
      "Machine Learning"
    ],
    image: "/images/eeg-schizophrenia.png",
    liveUrl: null,
    githubUrl: null
  },
  {
    id: 4,
    title: "StratEngine",
    description: "A machine learning-powered predictive analytics prototype designed to analyse historical sales data and generate data-driven business insights. Implements CSV-based data ingestion, time-series forecasting using Prophet, pricing prediction using Linear Regression, and interactive data visualization. Built with a modular architecture integrating a React frontend, Node.js backend, and Python-based analytics engine.",
    technologies: [
      "Python", "Pandas", "NumPy", "Scikit-learn",
      "Prophet", "Linear Regression", "Flask",
      "React", "Node.js", "Express",
      "Time-Series Forecasting"
    ],
    image: "https://github.com/yashsabne/stratEngine/blob/main/Screenshot%202025-05-24%20153435.png?raw=true",
    liveUrl: null,
    githubUrl: "https://github.com/yashsabne/stratEngine"
  },
  {
    id: 2,
    title: "LendLink",
    description: "A collaborative financial platform based on the Rotating Savings and Credit Association (ROSCA) model. Enables users to create and manage financial groups, automate contribution tracking, process payments, and distribute pooled funds through a custom fair-rotation winner-selection algorithm. Features secure authentication, real-time communication, and automated notifications.",
    technologies: [
      "React", "Node.js", "Express", "MongoDB",
      "Socket.IO", "Razorpay", "REST APIs", "JWT"
    ],
    image: "https://github.com/yashsabne/LendLink/blob/main/Screenshot%202025-01-19%20185520.png?raw=true",
    liveUrl: "https://lend-link-six.vercel.app",
    githubUrl: "https://github.com/yashsabne/LendLink"
  },
  {
    id: 3,
    title: "Kashvi (GWOC Final)",
    description: "A full-stack e-commerce platform developed during Google Winter of Code, featuring product discovery, advanced filtering, inventory management, secure authentication, shopping cart, checkout, and Razorpay payment integration. Includes an administrative dashboard for managing products and customer orders.",
    technologies: [
      "React", "Node.js", "MongoDB", "Express",
      "Redux Toolkit", "Razorpay", "Cloudinary", "JWT"
    ],
    image: "https://github.com/yashsabne/kashvi_GWOC_final/blob/main/products.png?raw=true",
    liveUrl: "https://kashvi-online-store.vercel.app",
    githubUrl: "https://github.com/yashsabne/kashvi_GWOC_final"
  }
];

function App() { 
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
 
    const handleScroll = () => {
      const sections = document.querySelectorAll('section');
      let currentSection = 'home';
      
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 100) {
          currentSection = section.id;
        }
      });
      
      setActiveSection(currentSection);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

 

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView();
      setMenuOpen(false);
    }
  };

  return (
    <div className={`min-h-screen  bg-gray-950 text-white`}>
      
      <Header   
        menuOpen={menuOpen}
        toggleMenu={toggleMenu}
        activeSection={activeSection}
        scrollToSection={scrollToSection}
      />
      
      <main>
        <Hero personalData={personalData} />
        
        <Achievements achievementsData={achievementsData} educationData={educationData} />
        <About personalData={personalData} />
        
        <Skills />
        <Projects projectsData={projectsData} />
        <Contact personalData={personalData} />
      </main>
      
      <Footer />

      <Analytics/>
    </div>
  );
}

export default App;
