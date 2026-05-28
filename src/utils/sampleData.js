export const sampleData = {
  personal: {
    name: "Alex Morgan",
    title: "Senior Full Stack Engineer",
    email: "alex.morgan@email.com",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    website: "alexmorgan.dev",
    linkedin: "linkedin.com/in/alexmorgan",
    github: "github.com/alexmorgan",
    photo: "",
    summary: "Dynamic and results-driven Senior Software Engineer with over 6 years of experience designing, building, and deploying robust web applications. Expertise in React, Node.js, TypeScript, and cloud architecture (AWS). Proven track record of leading cross-functional teams, optimizing application performance, and implementing scalable systems that improve user engagement by 40%."
  },
  experience: [
    {
      id: "exp-1",
      company: "TechNova Solutions",
      title: "Senior Software Engineer",
      location: "San Francisco, CA",
      start: "2023-03",
      end: "Present",
      current: true,
      description: "• Lead a team of 5 developers to design and launch an enterprise SaaS product using React, TypeScript, and Node.js.\n• Restructured the frontend application state, reducing API payload size by 35% and improving page load times by 1.2s.\n• Spearheaded the migration from a legacy monolithic codebase to microservices running on AWS ECS and Docker, reducing infrastructure costs by 20%.\n• Collaborated closely with UX/UI designers to build a reusable design system, decreasing UI development cycles by 30%."
    },
    {
      id: "exp-2",
      company: "PixelCraft Interactive",
      title: "Full Stack Developer",
      location: "Oakland, CA",
      start: "2020-06",
      end: "2023-02",
      current: false,
      description: "• Built and maintained highly interactive frontend features for e-commerce platforms using React, Redux, and CSS Grid.\n• Engineered backend RESTful APIs using Express and PostgreSQL, ensuring high throughput and secure authentication.\n• Implemented automated CI/CD pipelines using GitHub Actions, reducing deployment errors by 15%.\n• Mentored junior engineers and conducted detailed code reviews to maintain high standards of code quality and maintainability."
    }
  ],
  education: [
    {
      id: "edu-1",
      school: "University of California, Berkeley",
      degree: "B.S. in Computer Science",
      location: "Berkeley, CA",
      date: "2016-09 to 2020-05",
      description: "Graduated with Honors. Coursework in Advanced Algorithms, Database Systems, Web Security, and Software Engineering."
    }
  ],
  skills: [
    {
      id: "skill-1",
      category: "Languages",
      list: "TypeScript, JavaScript (ES6+), Python, SQL, HTML5, CSS3 / Sass"
    },
    {
      id: "skill-2",
      category: "Frameworks & Libraries",
      list: "React.js, Next.js, Node.js, Express, Redux Toolkit, Jest"
    },
    {
      id: "skill-3",
      category: "Tools & Cloud",
      list: "Git, Docker, AWS (S3, EC2, ECS, Lambda), Webpack, Vite, PostgreSQL"
    }
  ],
  projects: [
    {
      id: "proj-1",
      title: "Collaborative Kanban Board",
      technologies: "React, Socket.io, Node.js, Tailwind CSS",
      link: "github.com/alexmorgan/collab-board",
      description: "Real-time task management tool supporting dragging, live collaboration among multiple users, and persistent database storage. Features customizable workspaces and instant comments."
    },
    {
      id: "proj-2",
      title: "Personal Portfolio and Markdown Blog",
      technologies: "Next.js, MDX, CSS Modules, Vercel",
      link: "alexmorgan.dev",
      description: "A fast, SEO-optimized personal portfolio and blog site showing interactive project demos and hosting tech articles. Achieved 100/100 Google Lighthouse performance score."
    }
  ],
  languages: [
    { id: "lang-1", name: "English", proficiency: "Native / Bilingual" },
    { id: "lang-2", name: "Spanish", proficiency: "Conversational" }
  ],
  certifications: [
    { id: "cert-1", title: "AWS Certified Solutions Architect – Associate", issuer: "Amazon Web Services", date: "2024-04" },
    { id: "cert-2", title: "React Native Advanced Concepts", issuer: "Udemy Academy", date: "2021-11" }
  ],
  customSections: [
    {
      id: "cust-1",
      heading: "Interests",
      items: "Open-source contribution, Hiking & outdoor photography, Playing acoustic guitar, Tech podcasts."
    }
  ],
  design: {
    template: "modern", // modern, classic, minimalist, executive
    themeColor: "#1e3a8a", // Navy
    fontHeading: "Montserrat",
    fontBody: "Inter",
    fontSize: "medium", // small (12px), medium (14px), large (16px)
    margins: 20, // in mm
    sectionSpacing: 18, // spacing in px between major sections
    showPhoto: true,
    sectionsVisibility: {
      experience: true,
      education: true,
      projects: true,
      skills: true,
      languages: true,
      certifications: true,
      customSections: true
    },
    sectionsOrder: ["experience", "projects", "education", "skills", "certifications", "languages", "customSections"]
  }
};
