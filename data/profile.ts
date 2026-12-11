export interface Skill {
  name: string;
  level: number; // percentage (0 - 100)
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
}

export interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  description: string[];
  tags: string[];
}

export interface Project {
  title: string;
  description: string;
  category: "Web Development" | "Machine Learning & AI";
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  image: string; // fallback icon or background style
}

export interface Certificate {
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
}

export interface ProfileData {
  personalInfo: {
    name: string;
    firstName: string;
    lastName: string;
    titles: string[];
    bio: string;
    subBio: string;
    email: string;
    location: string;
    github: string;
    linkedin: string;
    instagram: string;
    twitter: string;
    facebook: string;
    resumeUrl: string;
    avatarUrl?: string;
  };
  about: {
    story: string;
    stats: { label: string; value: string }[];
    education: {
      degree: string;
      institution: string;
      period: string;
      details: string;
    }[];
  };
  skills: SkillCategory[];
  experiences: Experience[];
  projects: Project[];
  certificates: Certificate[];
}

export const profileData: ProfileData = {
  personalInfo: {
    name: "Muhammad Mirza Fanani",
    firstName: "Mirza",
    lastName: "Fanani",
    titles: ["Full-Stack Developer", "Machine Learning Engineer", "AI Developer"],
    bio: "Welcome to My Personal Portfolio.",
    subBio: "Welcome to My Personal Portfolio.",
    email: "mmirzafanani@gmail.com",
    location: "Indonesia",
    github: "https://github.com/Mirzafan", // Placeholder - user can replace
    linkedin: "https://www.linkedin.com/in/muhammad-mirza-fanani-186457390/", // Placeholder - user can replace
    instagram: "https://instagram.com/mirjaaa_0", // Placeholder - user can replace
    twitter: "https://x.com/mirjaaa_0", // Placeholder - user can replace
    facebook: "https://facebook.com/mirzafanani", // Placeholder - user can replace
    resumeUrl: "#",
    avatarUrl: "/ipan.jpeg", // Dynamically pulls your Github profile photo!
  },
  about: {
    story: "Saya adalah mahasiswa Teknik Informatika Universitas Dian Nuswantoro (UDINUS) yang memiliki ketertarikan pada pengembangan perangkat lunak dan teknologi web. Saya senang membangun aplikasi modern, responsif, dan mudah digunakan, serta terus mempelajari teknologi baru untuk mengembangkan kemampuan saya. Melalui pemrograman, saya berusaha mengubah ide menjadi solusi digital yang inovatif, efisien, dan bermanfaat.",
    stats: [
      { label: "Projects Completed", value: "15+" },
      { label: "Technologies Mastered", value: "12+" },
      { label: "Happy Clients/Collaborators", value: "100%" },
    ],
    education: [
      {
        degree: "Teknik Informatika",
        institution: "Universitas Dian Nuswantoro",
        period: "2023 - Present",
        details: "Focusing on Software Engineering, Databases, Web Technologies, Human-Computer Interaction, Artifial Intelligence, and Machine Learning.",
      },
      {
        degree: "IPA",
        institution: "SMAN 1 Demak",
        period: "2020 - 2023",
        details: "Excelled in Mathematics, Physics, and computer science basics.",
      },
    ],
  },
  skills: [
    {
      category: "Frontend Development",
      skills: [
        { name: "React / Next.js", level: 90 },
        { name: "TypeScript", level: 85 },
        { name: "Tailwind CSS", level: 95 },
        { name: "HTML5 & CSS3", level: 95 },
        { name: "JavaScript (ES6+)", level: 90 },
      ],
    },
    {
      category: "Backend & Database",
      skills: [
        { name: "Node.js / Express", level: 80 },
        { name: "RESTful APIs", level: 85 },
        { name: "PostgreSQL / MySQL", level: 75 },
        { name: "Prisma ORM", level: 80 },
        { name: "Git & Version Control", level: 85 },
      ],
    },
    {
      category: "AI & Data",
      skills: [
        { name: "Machine Learning", level: 80 },
        { name: "Python", level: 85 },
        { name: "TensorFlow / PyTorch", level: 75 },
        { name: "Computer Vision", level: 80 },
        { name: "Data Analysis", level: 85 },
      ],
    },
    {
      category: "Software Engineering",
      skills: [
        { name: "Object-Oriented Programming", level: 90 },
        { name: "Data Structures & Algorithms", level: 85 },
        { name: "Software Testing", level: 80 },
        { name: "System Design", level: 75 },
        { name: "Agile Development", level: 85 },
      ],
    },
  ],
  experiences: [
    {
      role: "Freelance Full-Stack Developer",
      company: "Self-Employed",
      location: "Remote",
      period: "2023 - Present",
      description: [
        "Architected and deployed responsive websites and web applications for local and international clients.",
        "Utilized React, Next.js, and Tailwind CSS to construct modern, fast, and accessible user interfaces.",
        "Integrated backend REST APIs, authentication flows, and PostgreSQL databases for complete dynamic web solutions.",
      ],
      tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"],
    },
    {
      role: "AI & Web Application Developer",
      company: "Personal Projects",
      location: "Indonesia",
      period: "2024 - Present",
      description: [
        "Developed AI-powered web applications combining machine learning and modern web technologies.",
        "Built SignTalkAI, an intelligent sign language recognition application using computer vision and deep learning.",
        "Integrated frontend, backend, and AI models into responsive and user-friendly web applications.",
      ],
      tags: [
        "Python",
        "TensorFlow",
        "Computer Vision",
        "React",
        "Next.js",
        "Machine Learning",
      ],
    },
    {
      role: "Web Development Student / Intern",
      company: "Tech Bootcamp & Projects",
      location: "Indonesia",
      period: "2023 - present",
      description: [
        "Acquired deep foundations in computer science, software design patterns, and programming languages.",
        "Built over a dozen practice projects ranging from vanilla HTML/CSS sites to fully responsive React applications.",
        "Collaborated with student peers on software engineering projects using Git workflows.",
      ],
      tags: ["JavaScript", "React", "Algorithms", "Git", "CSS Grid/Flexbox"],
    },
  ],
  projects: [
    {
      title: "Mr Montir",
      description: "A web-based e-commerce platform for purchasing automotive spare parts and accessories online. It features product browsing, shopping cart, secure checkout, user authentication, and an admin dashboard for managing products and orders, providing a fast and user-friendly shopping experience.",
      category: "Web Development",
      tags: ["HTML", "CSS", "PHP", "Javascript", "MySQL"],
      liveUrl: "https://github.com",
      githubUrl: "https://github.com/Mirzafan/Mr-Montir.git",
      image: "linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)",
    },
    {
      title: "Kidzpedia Store",
      description: "An e-commerce website that offers a wide range of educational and entertaining toys for children. The platform provides an easy and secure shopping experience, featuring product categories, detailed descriptions, a shopping cart, online payment options, and order tracking. Kidzpedia Store aims to help parents find high-quality toys that support children's learning, creativity, and development.",
      category: "Web Development",
      tags: ["Bootstrap", "CSS", "Javascript", "HTML", "MySQL"],
      liveUrl: "https://github.com",
      githubUrl: "https://github.com/Mirzafan/KidzPedia-Store.git",
      image: "linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)",
    },
    {
      title: "Hoodieccted",
      description: "an e-commerce website specializing in stylish and high-quality hoodies for men and women. The platform offers a variety of trendy designs, comfortable materials, secure online shopping, and convenient payment options, making it easy for customers to find the perfect hoodie for everyday wear.",
      category: "Web Development",
      tags: ["HTML", "CSS", "Javascript", "Bootstrap"],
      liveUrl: "https://mirzafan.github.io/Hoodieccted/",
      githubUrl: "https://github.com/Mirzafan/Hoodieccted.git",
      image: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
    },
    {
      title: "SignTalkAI (Sign Language Recognition)",
      description: "An intelligent sign language translation application utilizing real-time computer vision and deep learning models to bridge the communication gap for the hearing impaired.",
      category: "Machine Learning & AI",
      tags: ["Python", "TensorFlow", "OpenCV", "Flask", "Keras"],
      liveUrl: "https://web-production-93980.up.railway.app/",
      githubUrl: "https://github.com/Mirzafan/SignTalkAI.git",
      image: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
    },
    {
      title: "Dog Breed Classification",
      description: "a web-based application that uses artificial intelligence to identify dog breeds from uploaded images. Users can simply upload a photo of a dog, and the system analyzes the image using a deep learning model to predict the breed accurately. The website provides a fast, user-friendly, and reliable way to recognize various dog breeds.",
      category: "Machine Learning & AI",
      tags: ["TensorFlow", "Python", "Flask", "Keras", "OpenCV"],
      githubUrl: "https://github.com/Mirzafan",
      image: "linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)",
    },
  ],
  certificates: [
    {
      title: "Artificial Intelligence In The Era Of Digital Transformation (SEMNASTI)",
      issuer: "HMTI UDINUS",
      date: "June 2024",
      credentialUrl: "https://coursera.org",
    },
    {
      title: "Introduction to DevOps",
      issuer: "Coursera",
      date: "March 2026",
      credentialUrl: "https://coursera.org/share/c8bf84e46dcd902715b50b17ce999258",
    },
    {
      title: "Machine learning With Python",
      issuer: "Coursera",
      date: "March 2026",
      credentialUrl: "https://coursera.org/share/c16e69d437ed87b1c190e42393527ff3",
    },
    {
      title: "Introduction to Deep Learning & Neural Networks with Keras",
      issuer: "Coursera",
      date: "May 2026",
      credentialUrl: "https://coursera.org/share/66783e97098dd6dfe63e7f18376c2c5d",
    },
  ],
};
